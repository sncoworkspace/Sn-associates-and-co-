import { supabase } from './supabase';
import { User, Product, Order, SecurityLog, ProfessionalService, ServiceResource, EbookResource, ConsultationPayment } from '../types';
import { courses as dummyCourses } from '../data/courseData';
import { authService } from './authService';
import { APIClient } from './apiClient';
import config from './config';

import { emailService } from './emailService';
import { fallbackServices } from '../data/serviceData';

/**
 * URLs are now managed through centralized config or APIClient.
 */
const FORMSPREE_URL: string = "https://formspree.io/f/xvzprqlw";
const GOOGLE_SHEETS_URL: string = "";

// Internal helper to send notifications to Google Sheets and Email
const sendNotification = async (type: string, data: any) => {
    const payload = { ...data, form_type: type, timestamp: new Date().toISOString() };

    console.log(`Sending notification for ${type}...`, payload);

    // 1. Resend Emails (Admin + User) - Priority
    try {
        await emailService.sendNotification(type, data);
    } catch (e) {
        console.error("Email notification failed:", e);
    }

    // 2. Google Sheets Sync
    try {
        if (GOOGLE_SHEETS_URL && !GOOGLE_SHEETS_URL.includes('placeholder')) {
            await fetch(GOOGLE_SHEETS_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: JSON.stringify(payload),
                headers: { 'Content-Type': 'application/json' }
            });
        }
    } catch (e) { console.error("Sheets sync fail:", e); }

    // 3. Backup (Formspree)
    try {
        if (FORMSPREE_URL) {
            await fetch(FORMSPREE_URL, {
                method: 'POST',
                body: JSON.stringify(payload),
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
            });
        }
    } catch (e) { console.error("Backup (Formspree) fail:", e); }
};


const SERVICE_IMAGES: Record<string, string> = {
    "GST Registration & Amendments": "https://www.gstsuvidhacenters.com/WebsiteAssets/images/Services/GSTRegistrationAndCertificate.png",
    "Proprietorship Registration": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
    "Private Limited Company Registration": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    "Income Tax Advisory & ITR Filing": "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=800",
};


export const authDb = {
    getCurrentUser: (): User | null => {
        return authService.getCurrentUserSync();
    },
    setCurrentUser: (user: User | null) => {
        authService.setCachedUser(user);
        if (user) {
            try {
                localStorage.setItem('sn_db_current_user', JSON.stringify(user));
                localStorage.setItem('sn_user_storage', JSON.stringify(user));
                const rawUsers = localStorage.getItem('snac_local_users');
                if (rawUsers && user.email) {
                    const usersDb = JSON.parse(rawUsers);
                    if (usersDb[user.email.toLowerCase()]) {
                        usersDb[user.email.toLowerCase()].user = user;
                        localStorage.setItem('snac_local_users', JSON.stringify(usersDb));
                    }
                }
            } catch (e) {}
        }
    },
    logout: async () => {
        await authService.logout();
    },
    getAllUsers: async (): Promise<User[]> => {
        const { data } = await supabase.from('profiles').select('*');
        return (data || []).map(p => ({
            id: p.id,
            name: p.name,
            email: p.email || '',
            phone: p.phone,
            role: p.role,
            purchasedCourses: p.purchased_courses || [],
            joinedAt: p.joined_at,
            storageUsed: p.storage_used || 0,
            isBlocked: p.is_blocked
        }));
    },
    toggleUserBlock: async (userId: string) => {
        const { data: profile } = await supabase.from('profiles').select('is_blocked').eq('id', userId).single();
        await APIClient.put(`/api/users/${userId}`, { 
            userData: { is_blocked: !profile?.is_blocked } 
        });
    },
    updateUser: async (userId: string, userData: Partial<User>) => {
        await APIClient.put(`/api/users/${userId}`, {
            userData: {
                name: userData.name,
                phone: userData.phone,
                role: userData.role,
                purchased_courses: userData.purchasedCourses,
                is_blocked: userData.isBlocked
            }
        });
    },
};

export const productDb = {
    getAll: async (): Promise<Product[]> => {
        let dbProducts: Product[] = [];
        try {
            const { data } = await supabase.from('academy_assets').select('*').eq('status', 'published').order('created_at', { ascending: false });
            if (data && data.length > 0) {
                dbProducts = data.map(p => ({
                    id: p.id,
                    title: p.title,
                    type: p.type as any,
                    price: p.amount || 0,
                    originalPrice: p.amount || 0,
                    image: p.image_url || 'https://images.unsplash.com/photo-1454165833767-1316b044d1d7?auto=format&fit=crop&q=80&w=800',
                    description: p.description,
                    features: p.features || [],
                    rating: p.rating || 5.0,
                    students: p.students || 0,
                    author: p.author || 'Nagendra M',
                    updatedDate: p.updated_at || new Date().toISOString(),
                    language: p.language || 'English',
                    driveLink: p.drive_link,
                    youtubeLink: p.youtube_link,
                    content: p.content || []
                }));
            }
        } catch (e) {
            console.warn('Supabase academy_assets query fallback:', e);
        }

        // Merge dbProducts with dummyCourses (e-books & masterclasses from courseData)
        const combined = [...dbProducts];
        dummyCourses.forEach(c => {
            if (!combined.some(item => item.id === c.id || item.title.toLowerCase() === c.title.toLowerCase())) {
                combined.push(c);
            }
        });
        return combined;
    },
    getById: async (id: string): Promise<Product | null> => {
        try {
            const { data } = await supabase.from('academy_assets').select('*').eq('id', id).single();
            if (data) {
                return {
                    id: data.id,
                    title: data.title,
                    type: data.type as any,
                    price: data.amount || 0,
                    originalPrice: data.amount || 0,
                    image: data.image_url || 'https://images.unsplash.com/photo-1454165833767-1316b044d1d7?auto=format&fit=crop&q=80&w=800',
                    description: data.description,
                    features: data.features || [],
                    rating: data.rating || 5.0,
                    students: data.students || 0,
                    author: data.author || 'Nagendra M',
                    updatedDate: data.updated_at || new Date().toISOString(),
                    language: data.language || 'English',
                    driveLink: data.drive_link,
                    youtubeLink: data.youtube_link,
                    content: data.content || []
                };
            }
        } catch (e) {
            // fallback to dummyCourses
        }
        const fallback = dummyCourses.find(c => c.id === id);
        return fallback || null;
    },
    create: async (product: any) => {
        const response = await fetch('/api/academy/assets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                asset: {
                    title: product.title,
                    type: product.type.toLowerCase(),
                    amount: product.price,
                    image_url: product.image,
                    description: product.description,
                    drive_link: product.driveLink,
                    youtube_link: product.youtubeLink,
                    metadata: product.metadata || {},
                    category: product.category || (product.type === 'internship' ? 'Professional Training' : 'General'),
                    status: 'published'
                }
            })
        });
        if (!response.ok) throw new Error('Failed to create asset');
    },
    update: async (id: string, product: any) => {
        const response = await fetch(`/api/academy/assets/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                asset: {
                    title: product.title,
                    type: product.type.toLowerCase(),
                    amount: product.price,
                    image_url: product.image,
                    description: product.description,
                    drive_link: product.driveLink,
                    youtube_link: product.youtubeLink,
                    metadata: product.metadata || {},
                    category: product.category,
                    updated_at: new Date().toISOString()
                }
            })
        });
        if (!response.ok) throw new Error('Failed to update asset');
    },
    delete: async (id: string) => {
        const response = await fetch(`/api/academy/assets/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to delete asset');
    }
};

export const cartDb = {
    getCart: (): Product[] => JSON.parse(localStorage.getItem('sn_db_cart') || '[]'),
    addToCart: (product: Product) => {
        const cart = cartDb.getCart();
        if (!cart.find(p => p.id === product.id)) {
            cart.push(product);
            localStorage.setItem('sn_db_cart', JSON.stringify(cart));
            window.dispatchEvent(new Event("cart-updated"));
        }
    },
    removeFromCart: (productId: string) => {
        const cart = cartDb.getCart().filter(p => p.id !== productId);
        localStorage.setItem('sn_db_cart', JSON.stringify(cart));
        window.dispatchEvent(new Event("cart-updated"));
    },
    clearCart: () => {
        localStorage.removeItem('sn_db_cart');
        window.dispatchEvent(new Event("cart-updated"));
    },
    getCount: (): number => cartDb.getCart().length
};

export const orderDb = {
    createOrder: async (userId: string, items: Product[], totalAmount: number, paymentId: string) => {
        if (!userId || !items || !Array.isArray(items) || items.length === 0) {
            throw new Error("Invalid order: user or items missing");
        }
        if (typeof totalAmount !== 'number' || totalAmount <= 0 || isNaN(totalAmount)) {
            throw new Error("Invalid order total amount");
        }
        if (!paymentId || typeof paymentId !== 'string' || paymentId.trim().length < 5) {
            throw new Error("Valid payment ID required to finalize order");
        }
        if (import.meta.env.PROD && (paymentId.startsWith('pay_snac_dev_') || paymentId.startsWith('pay_mock_'))) {
            throw new Error("Simulated payment IDs are not accepted in production.");
        }

        const orderId = `ORD-${Date.now()}`;
        const { data: profile } = await supabase.from('profiles').select('purchased_courses, name, email').eq('id', userId).single();
        const localUser = authDb.getCurrentUser();
        const existing = profile?.purchased_courses || localUser?.purchasedCourses || [];
        const updated = [...new Set([...existing, ...items.map(i => i.id)])];

        try {
            await supabase.from('profiles').update({ purchased_courses: updated }).eq('id', userId);
        } catch (err) { console.error(err); }

        if (localUser) {
            localUser.purchasedCourses = updated;
            authDb.setCurrentUser(localUser);
            window.dispatchEvent(new Event('storage'));
        }

        try {
            await supabase.from('orders').insert({
                id: orderId,
                user_id: userId,
                items: JSON.stringify(items),
                total_amount: totalAmount,
                payment_id: paymentId,
                status: 'success',
                date: new Date().toISOString()
            });
            // Send email notifications (Admin + User)
            await sendNotification('Course Purchase', {
                name: profile?.name || 'Customer',
                email: profile?.email || '',
                id: orderId,
                total: totalAmount,
                payment_id: paymentId,
                items: items.map(i => i.title).join(', ')
            });
        } catch (e) { console.warn(e); }

        return {
            id: orderId,
            userId,
            userName: profile?.name || 'Customer',
            userEmail: profile?.email || '',
            items,
            totalAmount,
            status: 'success' as const,
            paymentId,
            date: new Date().toISOString()
        };
    },
    getAllOrders: async (): Promise<Order[]> => {
        const { data } = await supabase.from('orders').select('*, profiles(name, email)').order('date', { ascending: false });
        return (data || []).map(o => ({
            id: o.id,
            userId: o.user_id,
            userName: (o.profiles as any)?.name || 'User',
            userEmail: (o.profiles as any)?.email || '',
            items: typeof o.items === 'string' ? JSON.parse(o.items) : o.items,
            totalAmount: o.total_amount,
            status: o.status as any,
            paymentId: o.payment_id,
            date: o.date
        }));
    },
    getStats: async () => {
        const { data: orderData } = await supabase.from('orders').select('total_amount');
        const revenue = orderData?.reduce((sum, o) => sum + (o.total_amount || 0), 0) || 0;
        const { count: totalOrders } = await supabase.from('orders').select('*', { count: 'exact', head: true });
        const { count: totalUsers } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
        return { revenue, totalOrders: totalOrders || 0, totalUsers: totalUsers || 0 };
    }
};

export const blogDb = {
    getAll: async () => {
        const { data } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
        return (data || []).map((b: any) => ({
            ...b,
            date: b.created_at ? new Date(b.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Recently'
        }));
    },
    create: async (blog: any) => {
        await APIClient.post('/api/blogs', { blog });
    },
    delete: async (id: string) => {
        await APIClient.delete(`/api/blogs/${id}`);
    },
    update: async (id: string, blog: any) => {
        await APIClient.put(`/api/blogs/${id}`, { blog });
    }
};

export const formDb = {
    submitContact: async (formData: any) => {
        console.log("Submitting contact inquiry to Supabase...");
        const { error } = await supabase.from('contact_submissions').insert([{
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,
            created_at: formData.created_at || new Date().toISOString()
        }]);

        if (error) {
            console.error("Supabase Contact Error:", error);
            throw error;
        }

        await sendNotification('Contact Inquiry', formData);
    },
    getContactSubmissions: async () => {
        const { data } = await supabase.from('contact_submissions').select('*').order('created_at', { ascending: false });
        return data || [];
    },
    submitBooking: async (bookingData: any) => {
        console.log("Submitting consultation booking to Supabase...");
        const { error } = await supabase.from('consultation_bookings').insert([{
            name: bookingData.name,
            email: bookingData.email,
            phone: bookingData.phone,
            date: bookingData.date,
            time: bookingData.time,
            notes: bookingData.notes,
            payment_id: bookingData.payment_id,
            user_id: bookingData.user_id || authDb.getCurrentUser()?.id || null,
            created_at: bookingData.created_at || new Date().toISOString()
        }]);

        if (error) {
            console.error("Supabase Booking Error:", error);
            if (error.code === '23505') {
                 throw new Error("This time slot was just booked by someone else. Please select another time.");
            }
            throw new Error(error.message || "Failed to submit booking");
        }

        await sendNotification('Consultation Booking', bookingData);
    },
    getPublicBookedSlots: async (startDate: string, endDate: string, consultantId: string) => {
        try {
            const { data, error } = await supabase.rpc('get_public_booked_slots_v2', {
                start_date: startDate,
                end_date: endDate,
                p_consultant_id: consultantId
            });
            if (error) {
                console.warn("Could not fetch public booked slots from Supabase, default to open availability:", error.message);
                return [];
            }
            return data || [];
        } catch (err) {
            console.warn("Exception while fetching public booked slots:", err);
            return [];
        }
    },
    getBookings: async () => {
        try {
            const { data } = await supabase.from('consultation_bookings').select('*').order('created_at', { ascending: false });
            return data || [];
        } catch {
            return [];
        }
    },
    getConsultants: async () => {
        try {
            const { data, error } = await supabase.from('consultants').select('*').eq('is_active', true).order('name');
            if (error) {
                console.warn("Could not fetch consultants from Supabase:", error.message);
                return [];
            }
            return data || [];
        } catch (err) {
            console.warn("Exception while fetching consultants:", err);
            return [];
        }
    },
    submitEnrollment: async (enrollmentData: any) => {
        console.log("Submitting enrollment to Supabase...", enrollmentData);

        // Map frontend camelCase to database snake_case
        const dbData = {
            name: enrollmentData.name,
            email: enrollmentData.email,
            phone: enrollmentData.phone,
            college_profession: enrollmentData.collegeProfession || enrollmentData.college_profession || enrollmentData.college_profession,
            program: enrollmentData.program,
            price: enrollmentData.price,
            payment_status: enrollmentData.payment_status || 'success',
            payment_id: enrollmentData.payment_id,
            created_at: new Date().toISOString()
        };

        const { error } = await supabase.from('enrollments').insert([dbData]);

        if (error) {
            console.error("Supabase Enrollment Error:", error);
            throw error;
        }

        await sendNotification('Internship Enrollment', enrollmentData);
    },
    getEnrollments: async () => {
        const { data } = await supabase.from('enrollments').select('*').order('created_at', { ascending: false });
        return data || [];
    },
    deleteContact: async (id: string) => {
        const response = await fetch(`/api/forms/contact/${id}`, { method: 'DELETE', credentials: 'include' });
        if (!response.ok) throw new Error('Failed to delete inquiry');
    },
    deleteBooking: async (id: string) => {
        const response = await fetch(`/api/forms/bookings/${id}`, { method: 'DELETE', credentials: 'include' });
        if (!response.ok) throw new Error('Failed to delete booking');
    },
    deleteEnrollment: async (id: string) => {
        const response = await fetch(`/api/forms/enrollments/${id}`, { method: 'DELETE', credentials: 'include' });
        if (!response.ok) throw new Error('Failed to delete enrollment');
    }
};

export const servicesDb = {
    getAll: async (): Promise<ProfessionalService[]> => {
        const { data, error } = await supabase
            .from('professional_services')
            .select(`
                *,
                service_resources (*)
            `)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Supabase fetch error, using fallback:", error);
            return fallbackServices;
        }

        if (!data || data.length === 0) {
            return fallbackServices;
        }

        return (data || []).map(s => ({
            id: s.id,
            name: s.name,
            category: s.category,
            description: s.description,
            applicableClients: s.applicable_clients || [],
            fees: s.fees,
            status: s.status,
            resources: (s.service_resources || []).map((r: any) => ({
                id: r.id,
                name: r.name,
                link: r.link,
                type: r.type,
                access: r.access,
                isPublic: r.is_public
            })),
            createdAt: s.created_at,
            updatedAt: s.updated_at,
            image: SERVICE_IMAGES[s.name] || (s as any).image
        }));
    },

    create: async (service: Partial<ProfessionalService>) => {
        await APIClient.post('/api/services', { service });
    },

    update: async (id: string, service: Partial<ProfessionalService>) => {
        await APIClient.put(`/api/services/${id}`, { service });
    },

    delete: async (id: string) => {
        await APIClient.delete(`/api/services/${id}`);
    },

    seedServices: async () => {
        const productionServices = [
            // 1. Business Entity Incorporation & Registration
            { name: "Proprietorship Registration", category: "Business Entity Incorporation & Registration", description: "Simple business structure for individual owners.", applicable_clients: ["Individuals"], fees: "Custom", status: "Active" },
            { name: "Partnership Firm Registration", category: "Business Entity Incorporation & Registration", description: "Legal setup for shared business ownership.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "LLP Registration", category: "Business Entity Incorporation & Registration", description: "Limited liability protection with partnership flexibility.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Private Limited Company Registration", category: "Business Entity Incorporation & Registration", description: "Corporate structure ideal for startups and funding.", applicable_clients: ["Startups", "Businesses"], fees: "Custom", status: "Active" },
            { name: "One Person Company (OPC)", category: "Business Entity Incorporation & Registration", description: "Single-owner corporate entity with limited liability.", applicable_clients: ["Individuals", "Startups"], fees: "Custom", status: "Active" },
            { name: "Trust, Society & Section 8 Company", category: "Business Entity Incorporation & Registration", description: "Non-profit and charitable organization setups.", applicable_clients: ["Individuals", "Businesses"], fees: "Custom", status: "Active" },
            { name: "Indian & Foreign Subsidiary Setup", category: "Business Entity Incorporation & Registration", description: "Cross-border business expansion solutions.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Nidhi Company Registration", category: "Business Entity Incorporation & Registration", description: "Registration for mutual benefit companies in the NBFC sector.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Startup India Registration", category: "Business Entity Incorporation & Registration", description: "DPIIT recognition for startups to unlock tax benefits and incentives.", applicable_clients: ["Startups"], fees: "Custom", status: "Active" },

            // 2. Post-Incorporation & Business Registrations
            { name: "PAN & TAN Application", category: "Post-Incorporation & Business Registrations", description: "Essential tax identification numbers.", applicable_clients: ["Individuals", "Businesses"], fees: "Custom", status: "Active" },
            { name: "GST Registration & Amendments", category: "Post-Incorporation & Business Registrations", description: "Statutory indirect tax registration and updates.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "MSME (Udyam) Registration", category: "Post-Incorporation & Business Registrations", description: "Government recognition for MSME benefits.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Shop & Establishment License", category: "Post-Incorporation & Business Registrations", description: "Mandatory state-level commercial registration.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "PF & ESI Registration", category: "Post-Incorporation & Business Registrations", description: "Social security compliance for employee welfare.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Trade & FSSAI (Food) License", category: "Post-Incorporation & Business Registrations", description: "Industrial trade and food safety certifications.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Startup India Registration (Post-Inc)", category: "Post-Incorporation & Business Registrations", description: "Recognition for tax holidays and benefits.", applicable_clients: ["Startups"], fees: "Custom", status: "Active" },

            // 3. Tax & Legal Compliance Services
            { name: "Income Tax Advisory & ITR Filing", category: "Tax & Legal Compliance Services", description: "Strategic planning and return filing.", applicable_clients: ["Individuals", "Businesses"], fees: "Custom", status: "Active" },
            { name: "Income Tax & GST Audit", category: "Tax & Legal Compliance Services", description: "Professional verification of accounts and tax.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "E-TDS Filing", category: "Tax & Legal Compliance Services", description: "Quarterly filing for tax deducted at source.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Representation & Appeals", category: "Tax & Legal Compliance Services", description: "Legal defense before tax authorities.", applicable_clients: ["Individuals", "Businesses"], fees: "Custom", status: "Active" },
            { name: "ROC Annual Filings", category: "Tax & Legal Compliance Services", description: "Corporate compliance with the Registrar of Companies.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "FDI & FEMA Compliance", category: "Tax & Legal Compliance Services", description: "Managing foreign investment regulations.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Share Transfer & Reporting", category: "Tax & Legal Compliance Services", description: "Legal documentation for equity changes.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },

            // 4. Outsourcing, Accounting & CFO Services
            { name: "Virtual CFO Services", category: "Outsourcing, Accounting & CFO Services", description: "High-level strategic financial leadership.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Outsourced Accounting & Bookkeeping", category: "Outsourcing, Accounting & CFO Services", description: "Digital accounting on Tally/Zoho/Quickbooks.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Payroll & Labour Law", category: "Outsourcing, Accounting & CFO Services", description: "Monthly salary processing and labour compliance.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "CMA Data & Project Reports", category: "Outsourcing, Accounting & CFO Services", description: "Financial projections for bank loans.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Business Valuation", category: "Outsourcing, Accounting & CFO Services", description: "Accurate valuation for funding and mergers.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Due Diligence Services", category: "Outsourcing, Accounting & CFO Services", description: "Comprehensive legal and financial audits.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Registered Valuer Services", category: "Outsourcing, Accounting & CFO Services", description: "Official IBBI-certified valuations.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },

            // 5. Digital, Technology & Growth Services
            { name: "Website Design & Development", category: "Digital, Technology & Growth Services", description: "High-performance professional websites.", applicable_clients: ["Startups", "Businesses"], fees: "Custom", status: "Active" },
            { name: "SEO-Optimized Business Websites", category: "Digital, Technology & Growth Services", description: "Built to rank on Google search results.", applicable_clients: ["Businesses"], fees: "Custom", status: "Active" },
            { name: "Digital Marketing & Promotion", category: "Digital, Technology & Growth Services", description: "Holistic online growth and visibility.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Social Media Marketing (SMM)", category: "Digital, Technology & Growth Services", description: "Branding across LinkedIn, Meta, and Instagram.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Google Ads Campaigns", category: "Digital, Technology & Growth Services", description: "Targeted lead generation through paid search.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Lead Generation & Branding", category: "Digital, Technology & Growth Services", description: "Building brand authority and sales pipelines.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },

            // 6. SNAC Academy: Professional Training
            { name: "GST Master Course (Practical)", category: "SNAC Academy: Professional Training", description: "Live portal training for practitioners.", applicable_clients: ["Individuals"], fees: "Custom", status: "Active" },
            { name: "ITR Master Course", category: "SNAC Academy: Professional Training", description: "End-to-end Income Tax filing workshops.", applicable_clients: ["Individuals"], fees: "Custom", status: "Active" },
            { name: "Compliance Guides & Toolkits", category: "SNAC Academy: Professional Training", description: "Ready-to-use business document templates.", applicable_clients: ["Businesses", "Startups"], fees: "Custom", status: "Active" },
            { name: "Internship Programs", category: "SNAC Academy: Professional Training", description: "15-day, 30-day, and 3-month practical certifications.", applicable_clients: ["Individuals"], fees: "Custom", status: "Active" },
            { name: "Business Strategy E-Books", category: "SNAC Academy: Professional Training", description: "Growth manuals for startups and MSMEs.", applicable_clients: ["Individuals", "Businesses"], fees: "Custom", status: "Active" }
        ];

        const { error } = await supabase.from('professional_services').insert(productionServices);
        if (error) throw error;
        return true;
    }
};


export const securityDb = {
    addLog: async (userId: string, action: string, status: string) => {
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
        if (!isUuid) return;
        try {
            await supabase.from('security_logs').insert({
                user_id: userId,
                action,
                status,
                ip_address: '0.0.0.0',
                timestamp: new Date().toISOString()
            });
        } catch {}
    },
    getLogs: async (userId: string): Promise<SecurityLog[]> => {
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
        if (!isUuid) return [];
        try {
            const { data } = await supabase
                .from('security_logs')
                .select('*')
                .eq('user_id', userId)
                .order('timestamp', { ascending: false })
                .limit(20);
            return (data || []).map(l => ({
                id: l.id, userId: l.user_id, action: l.action, timestamp: l.timestamp, ipAddress: l.ip_address, status: l.status as any
            }));
        } catch {
            return [];
        }
    },
    getAllLogs: async (): Promise<any[]> => {
        try {
            const { data } = await supabase.from('security_logs').select('*, profiles(name, email)').order('timestamp', { ascending: false }).limit(100);
            return data || [];
        } catch {
            return [];
        }
    }
};

export const resourceDb = {
    getAll: async (): Promise<EbookResource[]> => {
        const { data, error } = await supabase
            .from('resources')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        return (data || []).map(r => ({
            id: r.id,
            title: r.title,
            description: r.description,
            imageUrl: r.image_url,
            gdriveUrl: r.gdrive_url,
            category: r.category,
            status: r.status,
            buttonText: r.button_text,
            createdAt: r.created_at,
            updatedAt: r.updated_at
        }));
    },

    extractGDriveId: (url: string): string | null => {
        const regex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|d\/)([a-zA-Z0-9_-]{25,})/;
        const match = url.match(regex);
        return match ? match[1] : null;
    },

    create: async (resource: Partial<EbookResource>) => {
        const response = await fetch('/api/resources', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                resource: {
                    title: resource.title,
                    description: resource.description,
                    image_url: resource.imageUrl,
                    gdrive_url: resource.gdriveUrl,
                    category: resource.category,
                    status: resource.status || 'Active',
                    button_text: resource.buttonText || 'Download Now'
                }
            })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to create resource');
        }
        return await response.json();
    },

    update: async (id: string, resource: Partial<EbookResource>) => {
        const response = await fetch(`/api/resources/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                resource: {
                    title: resource.title,
                    description: resource.description,
                    image_url: resource.imageUrl,
                    gdrive_url: resource.gdriveUrl,
                    category: resource.category,
                    status: resource.status,
                    button_text: resource.buttonText,
                    updated_at: new Date().toISOString()
                }
            })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to update resource');
        }
    },

    delete: async (id: string) => {
        const response = await fetch(`/api/resources/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to delete resource');
        }
    },

    toggleStatus: async (id: string, currentStatus: 'Active' | 'Inactive') => {
        const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
        const response = await fetch(`/api/resources/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                resource: { status: newStatus, updated_at: new Date().toISOString() }
            })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to toggle status');
        }
    }
};

export const settingsDb = {
    getSettings: () => {
        const stored = localStorage.getItem('sn_site_settings');
        return stored ? JSON.parse(stored) : {
            homeHeroTitleSize: 'text-5xl md:text-7xl',
            homeSectionTitleSize: 'text-4xl md:text-5xl',
            serviceTitleSize: 'text-3xl',
            globalFontFamily: 'font-sans'
        };
    },
    saveSettings: (settings: any) => {
        localStorage.setItem('sn_site_settings', JSON.stringify(settings));
        window.dispatchEvent(new Event('site-settings-updated'));
    }
};

export const paymentDb = {
    createPayment: async (paymentData: Partial<ConsultationPayment>) => {
        const { data, error } = await supabase
            .from('consultation_payments')
            .insert([{
                user_id: paymentData.userId,
                name: paymentData.name,
                email: paymentData.email,
                phone: paymentData.phone,
                service_name: paymentData.serviceName || 'Consultation',
                amount: paymentData.amount,
                razorpay_order_id: paymentData.razorpayOrderId,
                payment_status: paymentData.paymentStatus || 'pending',
                created_at: new Date().toISOString()
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    updatePaymentStatus: async (orderId: string, paymentId: string, status: 'success' | 'failed') => {
        const { error } = await supabase
            .from('consultation_payments')
            .update({
                razorpay_payment_id: paymentId,
                payment_status: status,
                updated_at: new Date().toISOString()
            })
            .eq('razorpay_order_id', orderId);

        if (error) throw error;
    },

    getPaymentsByUser: async (userId: string) => {
        const { data } = await supabase
            .from('consultation_payments')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        return (data || []).map((p: any) => ({
            id: p.id,
            userId: p.user_id,
            name: p.name,
            email: p.email,
            phone: p.phone,
            serviceName: p.service_name,
            amount: p.amount,
            razorpayOrderId: p.razorpay_order_id,
            razorpayPaymentId: p.razorpay_payment_id,
            paymentStatus: p.payment_status,
            createdAt: p.created_at
        }));
    },

    linkPaymentToUser: async (email: string, userId: string) => {
        // Link all guest payments with this email to the new user
        const { error } = await supabase
            .from('consultation_payments')
            .update({ user_id: userId })
            .eq('email', email)
            .is('user_id', null);

        if (error) throw error;
    }
};
