import React, { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { SAMPLE_FEEDBACK_REVIEWS } from '../data/feedback';
import type { FeedbackReview } from '../types/hubs';
import { triggerHaptic } from '../utils/haptics';
import { readStorage, writeStorage } from '../utils/storage';

const FEEDBACK_STORAGE_KEY = 'hubs_feedback_v1';

const feedbackSchema = z.object({
  name: z.string().trim().min(2, 'Vui lòng nhập tên của bạn (tối thiểu 2 ký tự).').max(60),
  faculty: z.string().trim().min(2, 'Vui lòng nhập khoa hoặc lớp của bạn.').max(80),
  rating: z.number().min(1).max(5),
  comment: z.string().trim().min(8, 'Nhận xét cần tối thiểu 8 ký tự.').max(350),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

interface FeedbackSectionProps {
  hapticsEnabled: boolean;
  onNotify: (type: 'success' | 'info', text: string) => void;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  hapticsEnabled,
  onNotify,
}) => {
  const [userReviews, setUserReviews] = useState<FeedbackReview[]>(() => {
    const saved = readStorage<FeedbackReview[]>(FEEDBACK_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  const allReviews = useMemo(
    () => [...userReviews, ...SAMPLE_FEEDBACK_REVIEWS],
    [userReviews]
  );

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return 0;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / allReviews.length;
  }, [allReviews]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: '',
      faculty: '',
      rating: 5,
      comment: '',
    },
  });

  const currentRating = watch('rating');

  const onSubmit = async (values: FeedbackFormValues) => {
    await new Promise((r) => window.setTimeout(r, 260));
    const entry: FeedbackReview = {
      id: `user-rev-${Date.now()}`,
      name: values.name.trim(),
      faculty: values.faculty.trim(),
      rating: values.rating,
      comment: values.comment.trim(),
      createdAt: new Date().toISOString(),
      isDemoSample: false,
    };

    const next = [entry, ...userReviews];
    setUserReviews(next);
    writeStorage(FEEDBACK_STORAGE_KEY, next);
    reset({ name: '', faculty: '', rating: 5, comment: '' });
    triggerHaptic('success', hapticsEnabled);
    onNotify('success', 'Đã đăng đánh giá trải nghiệm HUBS của bạn!');
  };

  return (
    <section
      id="danh-gia"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              07. Đánh giá & Phản hồi trải nghiệm
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Cảm nhận mẫu và đóng góp trực tiếp từ người trải nghiệm
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Các nhận xét mặc định được gắn nhãn <strong className="font-semibold text-slate-900 dark:text-white">Dữ liệu minh họa</strong>. Đánh giá mới bạn gửi sẽ hiển thị ngay lập tức và lưu trên LocalStorage.
            </p>
          </div>

          {/* Average Rating Summary */}
          <div className="p-4 sm:px-6 rounded-2xl border hubs-glass flex items-center gap-4 self-start lg:self-auto shadow-sm">
            <div className="text-3xl font-extrabold font-mono-tabular text-slate-950 dark:text-white">
              {averageRating.toFixed(1).replace('.', ',')}
            </div>
            <div>
              <div className="flex items-center gap-1" aria-label={`Điểm trung bình ${averageRating.toFixed(1)} trên 5 sao`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(averageRating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Trên {allReviews.length} lượt nhận xét (bao gồm dữ liệu minh họa)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Reviews List */}
          <div className="lg:col-span-7 space-y-4">
            {allReviews.map((review) => (
              <article
                key={review.id}
                className="p-5 sm:p-6 rounded-2xl border hubs-glass space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                      {review.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {review.faculty} ·{' '}
                      {review.isDemoSample ? 'Dữ liệu minh họa' : 'Đánh giá vừa gửi (LocalStorage)'}
                    </p>
                  </div>

                  <div className="flex items-center gap-1" aria-label={`${review.rating} trên 5 sao`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {review.comment}
                </p>
              </article>
            ))}
          </div>

          {/* Submit Feedback Form */}
          <div className="lg:col-span-5 rounded-2xl border hubs-glass p-6 space-y-5 shadow-md">
            <div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Gửi đánh giá của bạn
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Đánh giá sẽ cập nhật điểm trung bình và hiển thị ngay trong danh sách.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit, () => triggerHaptic('error', hapticsEnabled))}
              className="space-y-4"
            >
              <div>
                <span className="block text-xs font-semibold mb-2">Mức độ hài lòng *</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= currentRating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          triggerHaptic('light', hapticsEnabled);
                          setValue('rating', star, { shouldValidate: true });
                        }}
                        aria-label={`Chọn ${star} sao`}
                        className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 flex items-center justify-center hover:border-amber-400 transition-colors"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            filled
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-mono-tabular font-semibold text-slate-600 dark:text-slate-300">
                    {currentRating}/5 sao
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="fb-name" className="block text-xs font-semibold mb-1.5">
                  Tên của bạn *
                </label>
                <input
                  id="fb-name"
                  type="text"
                  placeholder="Lê Hoàng Nam"
                  {...register('name')}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fb-faculty" className="block text-xs font-semibold mb-1.5">
                  Khoa / Đơn vị *
                </label>
                <input
                  id="fb-faculty"
                  type="text"
                  placeholder="Khoa Ngôn ngữ & Văn hóa Trung Quốc"
                  {...register('faculty')}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
                {errors.faculty && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.faculty.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="fb-comment" className="block text-xs font-semibold mb-1.5">
                  Nhận xét trải nghiệm *
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  placeholder="Chia sẻ điểm bạn thích hoặc góp ý để HUBS hoàn thiện hơn..."
                  {...register('comment')}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm resize-none"
                />
                {errors.comment && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.comment.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[46px] px-5 rounded-xl text-xs font-semibold disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--hubs-primary)',
                  color: 'var(--hubs-primary-contrast)',
                }}
              >
                {isSubmitting ? 'Đang gửi nhận xét...' : 'Đăng nhận xét'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
