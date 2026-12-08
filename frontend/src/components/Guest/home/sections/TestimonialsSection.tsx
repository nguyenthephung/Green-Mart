import React from 'react';
import { Link } from 'react-router-dom';
import { Star, CheckCircle2, ArrowRight } from 'lucide-react';
import { useUserStore } from '../../../../stores/useUserStore';

interface Testimonial {
  id: number;
  name: string;
  image: string;
  text: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  const user = useUserStore(state => state.user);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Trải nghiệm thực tế
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
            Khách hàng nội trợ nói gì về GreenMart
          </h2>
        </div>

        {!user && (
          <Link to="/register" className="btn-3d-dark px-4 py-2.5 rounded-xl text-xs sm:text-sm">
            <span>Đăng ký thành viên</span>
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map(item => (
          <div key={item.id} className="card-3d p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-amber-400" />
              ))}
            </div>

            <blockquote className="text-[15px] text-stone-700 dark:text-stone-200 leading-relaxed font-medium">
              “{item.text}”
            </blockquote>

            <div className="flex items-center gap-3 pt-3 border-t border-stone-100 dark:border-white/10">
              <img
                src={item.image}
                alt={item.name}
                className="w-11 h-11 rounded-2xl object-cover border border-stone-200 dark:border-white/10"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-extrabold text-stone-900 dark:text-white">
                    {item.name}
                  </span>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  Đã mua hàng xác thực tại TP.HCM
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
