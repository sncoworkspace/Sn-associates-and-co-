
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { productDb, cartDb } from '../services/localDb';
import { Product } from '../types';
import { Star, Globe, AlertCircle, Check, PlayCircle, FileText, Lock, ShieldCheck, ShoppingCart, Video, CheckCircle, Loader2, Layout, X, Play, Award, Sparkles } from 'lucide-react';
import { getProductImageUrl, handleImageError } from '../utils/imageAssets';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewTopic, setPreviewTopic] = useState<string>('');

  useEffect(() => {
    const fetchProduct = async () => {
        if (!id) {
            setLoading(false);
            return;
        }
        try {
            const data = await productDb.getById(id);
            setProduct(data);
        } catch (e) {
            console.error("Detail error", e);
        } finally {
            setLoading(false);
        }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <Loader2 size={32} className="animate-spin text-blue-600" />
      </div>
  );

  if (!product) return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-slate-50">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Item Not Found</h2>
        <p className="text-sm text-slate-500 mb-6">
          The course or resource you are looking for does not exist or may have been archived.
        </p>
        <Link
          to="/store"
          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-bold px-6 py-3 rounded-xl transition shadow-lg w-full"
        >
          Explore Academy Store
        </Link>
      </div>
    </div>
  );

  const handleBuyNow = () => {
    cartDb.addToCart(product);
    navigate('/checkout');
  };

  const handleAddToCart = () => {
    cartDb.addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const openPreview = (topicName?: string) => {
    setPreviewTopic(topicName || (product.content?.[0]?.items?.[0] || 'Introduction & Core Foundations'));
    setShowPreviewModal(true);
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <Helmet>
        <title>{`${product.title} | SN Associates & Co`}</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={`https://snassociatesandco.com/product/${product.id}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.title} | SN Associates & Co`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:url" content={`https://snassociatesandco.com/product/${product.id}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.title} | SN Associates & Co`} />
        <meta name="twitter:description" content={product.description} />
        <meta name="twitter:url" content={`https://snassociatesandco.com/product/${product.id}`} />
      </Helmet>
      {showToast && (
          <div className="fixed top-24 right-4 z-[100] bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-fadeIn border border-white/10">
              <CheckCircle className="text-green-400" size={20} />
              <div>
                  <h4 className="font-bold text-sm">Added to Cart</h4>
                  <p className="text-xs text-slate-400 truncate max-w-[150px]">{product.title}</p>
              </div>
              <button onClick={() => navigate('/cart')} className="ml-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition">
                  Cart
              </button>
          </div>
      )}

      {/* Interactive Course / Resource Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-6 flex justify-between items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5 mb-1">
                  <Sparkles size={14} /> Free Masterclass Preview
                </span>
                <h3 className="text-xl font-bold text-white">{product.title}</h3>
                <p className="text-xs text-slate-400 mt-1">Lesson Topic: {previewTopic}</p>
              </div>
              <button 
                onClick={() => setShowPreviewModal(false)} 
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Mock Video Player / Preview Card */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video flex flex-col items-center justify-center text-center p-6 border border-slate-800 shadow-inner group">
                <div className="w-16 h-16 rounded-full bg-blue-600/90 text-white flex items-center justify-center mb-3 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <Play size={28} className="ml-1 fill-white" />
                </div>
                <h4 className="text-white font-bold text-base mb-1">{previewTopic}</h4>
                <p className="text-xs text-slate-300 max-w-md">
                  Practical hands-on breakdown led by Senior CA faculty at SN Associates & Co. Includes real-world client case studies and compliance walk-throughs.
                </p>
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-slate-200 text-[10px] px-2.5 py-1 rounded-full font-mono">
                  06:45 Preview Snippet
                </div>
              </div>

              {/* What you'll unlock */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">What you unlock in full access:</h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> All {product.content?.reduce((acc: number, c: any) => acc + (c.items?.length || 0), 0) || 'comprehensive'} modules & lessons</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> Downloadable templates & Excel sheets</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> Verified SNA Academy Certificate</li>
                  <li className="flex items-center gap-2"><Check size={14} className="text-green-600" /> 1-on-1 Q&A support from CA instructors</li>
                </ul>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleBuyNow();
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-blue-600/20 text-center"
                >
                  Enroll Now for ₹{product.price}
                </button>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="px-6 py-3 border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition text-center"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 relative z-10">
          <div className="md:w-2/3 pr-0 md:pr-12">
            <div className="text-blue-300 text-xs font-bold mb-4 flex gap-2 items-center uppercase tracking-widest">
              <Link to="/store" className="hover:underline">Academy Store</Link> <span>/</span>
              <span className="text-blue-100">{product.type}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight font-serif">{product.title}</h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl">{product.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm mb-10">
              <div className="flex items-center gap-2 text-amber-400 font-black">
                 <span className="text-lg">{product.rating}</span>
                 <div className="flex"><Star size={18} fill="currentColor" /></div>
              </div>
              <div className="bg-white/10 px-4 py-1.5 rounded-full border border-white/10 text-blue-100">
                {product.students} Global Learners
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                 <span className="text-blue-400">By {product.author}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
               <span className="flex items-center gap-2"><AlertCircle size={14} className="text-blue-400" /> Updated {product.updatedDate}</span>
               <span className="flex items-center gap-2"><Globe size={14} className="text-blue-400" /> {product.language}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12 relative">
        <div className="md:w-2/3">
           <div className="border border-slate-200 p-8 rounded-[2rem] mb-12 bg-slate-50/50 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Learning Path Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {(product.features || []).map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-slate-700">
                       <CheckCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
                       <span className="text-sm font-medium">{feature}</span>
                    </div>
                 ))}
              </div>
           </div>

           <div className="mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Syllabus & Curriculum</h2>
              <div className="space-y-4">
                 {(product.content || []).map((section: any, idx: number) => (
                    <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                       <div className="bg-slate-50 p-5 font-bold text-slate-800 flex justify-between items-center">
                          <span className="flex items-center gap-3"><Layout size={20} className="text-blue-600" /> {section.title}</span>
                          <span className="text-[10px] font-black uppercase text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-100">{section.items?.length || 0} Topics</span>
                       </div>
                       <div className="bg-white">
                          {(section.items || []).map((item: string, i: number) => (
                             <div key={i} className="p-4 pl-12 flex items-center justify-between hover:bg-slate-50 border-t border-slate-100 first:border-0 transition-colors">
                                <div className="flex items-center gap-4 text-sm text-slate-600">
                                   {product.type === 'Course' ? <Video size={16} className="text-purple-500" /> : <FileText size={16} className="text-green-500" />}
                                   <span className="font-medium">{item}</span>
                                </div>
                                {idx === 0 && i === 0 ? (
                                   <button
                                     onClick={() => openPreview(item)}
                                     className="text-[11px] text-blue-600 font-bold uppercase bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full transition flex items-center gap-1 border border-blue-200"
                                   >
                                     <Play size={10} className="fill-blue-600" /> Preview
                                   </button>
                                ) : (
                                   <Lock size={14} className="text-slate-300" />
                                )}
                             </div>
                          ))}
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="md:w-1/3 relative">
           <div className="sticky top-24 bg-white shadow-2xl border border-slate-200 rounded-[2.5rem] overflow-hidden group">
              <div 
                onClick={() => openPreview()}
                className="h-56 bg-slate-900 relative cursor-pointer overflow-hidden group/thumb"
                role="button"
                aria-label="Watch course promo preview"
              >
                  <img 
                    src={getProductImageUrl(product.id, product.title, product.image)} 
                    alt={product.title} 
                    onError={(e) => handleImageError(e, product.title, product.id)}
                    className="w-full h-full object-cover opacity-90 group-hover/thumb:scale-105 transition-transform duration-700" 
                  />
                 <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover/thumb:bg-black/40 transition">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover/thumb:scale-110 transition active:scale-95">
                       <PlayCircle size={32} className="text-blue-600 ml-1" />
                    </div>
                 </div>
                 <div className="absolute bottom-4 left-0 right-0 text-center font-black text-white text-xs uppercase tracking-widest drop-shadow-lg flex items-center justify-center gap-1.5">
                   <Play size={12} className="fill-white" /> Watch Free Preview
                 </div>
              </div>

              <div className="p-8">
                 <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-4xl font-black text-slate-900">₹{product.price}</span>
                    {product.originalPrice > product.price && product.originalPrice > 0 && (
                        <>
                            <span className="text-xl text-slate-400 line-through">₹{product.originalPrice}</span>
                            <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg">
                                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% SAVING
                            </span>
                        </>
                    )}
                 </div>

                 <div className="flex flex-col gap-4 mb-8">
                    <button onClick={handleBuyNow} className="w-full bg-slate-900 hover:bg-black text-white font-bold py-5 rounded-2xl text-lg transition shadow-xl shadow-slate-900/10 active:scale-95">
                       Unlock Immediate Access
                    </button>
                    <button onClick={handleAddToCart} className="w-full bg-white border-2 border-slate-900 hover:bg-slate-50 text-slate-900 font-bold py-4 rounded-2xl transition flex items-center justify-center gap-2 active:scale-95">
                       <ShoppingCart size={20} /> Add to Collection
                    </button>
                 </div>
                 
                 <div className="space-y-4 py-6 border-t border-slate-100 text-sm text-slate-600 font-medium">
                    <p className="font-black text-slate-900 uppercase tracking-widest text-[10px] mb-2">Technical Specification:</p>
                    <div className="flex items-center gap-3"><Video size={18} className="text-blue-600" /> {product.type === 'Course' ? 'HD Video Content' : 'Printable E-Book Asset'}</div>
                    <div className="flex items-center gap-3"><FileText size={18} className="text-blue-600" /> Full Perpetual License</div>
                    <div className="flex items-center gap-3"><ShieldCheck size={18} className="text-blue-600" /> Official SNA Certificate</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
