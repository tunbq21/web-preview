import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ClipboardCheck, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { PROJECT_INFO } from '../data/project';
import type { ParticipationSubmission, ParticipationType } from '../types/hubs';
import { submitToReceiverEmail } from '../utils/formSubmit';
import { triggerHaptic } from '../utils/haptics';
import { readStorage, writeStorage } from '../utils/storage';

const PARTICIPATION_STORAGE_KEY = 'hubs_participation_v1';

const participationSchema = z.object({
  fullName: z.string().trim().min(2, 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).').max(80),
  studentId: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9]{6,12}$/, 'MSSV gồm 6–12 ký tự chữ hoặc số.'),
  email: z.string().trim().email('Vui lòng nhập địa chỉ email hợp lệ.'),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)(3|5|7|8|9)[0-9]{8}$/, 'Số điện thoại Việt Nam chưa hợp lệ.'),
  participationType: z.enum([
    'Trải nghiệm dùng thử',
    'Cộng tác viên hỗ trợ tại phòng',
    'Đóng góp ý kiến',
  ]),
  message: z.string().max(400, 'Lời nhắn tối đa 400 ký tự.').optional(),
});

type ParticipationFormValues = z.infer<typeof participationSchema>;

interface ParticipationSectionProps {
  hapticsEnabled: boolean;
  onNotify: (type: 'success' | 'info', text: string) => void;
}

const PARTICIPATION_OPTIONS: { value: ParticipationType; desc: string }[] = [
  {
    value: 'Trải nghiệm dùng thử',
    desc: 'Đăng ký tham gia dùng thử quy trình quét QR giữ chỗ trong giai đoạn Pilot.',
  },
  {
    value: 'Cộng tác viên hỗ trợ tại phòng',
    desc: 'Đồng hành hướng dẫn sinh viên check-in 15 phút tại Homies đa năng, C3, B2.',
  },
  {
    value: 'Đóng góp ý kiến',
    desc: 'Gửi đề xuất cải tiến sơ đồ chỗ ngồi, quy định hoặc giao diện sử dụng.',
  },
];

export const ParticipationSection: React.FC<ParticipationSectionProps> = ({
  hapticsEnabled,
  onNotify,
}) => {
  const [submissions, setSubmissions] = useState<ParticipationSubmission[]>(() => {
    const saved = readStorage<ParticipationSubmission[]>(PARTICIPATION_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [justSubmitted, setJustSubmitted] = useState<ParticipationSubmission | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ParticipationFormValues>({
    resolver: zodResolver(participationSchema),
    defaultValues: {
      fullName: '',
      studentId: '',
      email: '',
      phone: '',
      participationType: 'Trải nghiệm dùng thử',
      message: '',
    },
  });

  const selectedType = watch('participationType');

  const onSubmit = async (values: ParticipationFormValues) => {
    const entry: ParticipationSubmission = {
      id: `REG-${Date.now().toString().slice(-6)}`,
      fullName: values.fullName.trim(),
      studentId: values.studentId.trim().toUpperCase(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      participationType: values.participationType,
      message: values.message?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const { sentRemote } = await submitToReceiverEmail(PROJECT_INFO.receiverEmail, {
      subject: `[HUBS ULIS] Đăng ký ${entry.participationType} - ${entry.fullName} (${entry.studentId})`,
      fullName: entry.fullName,
      studentId: entry.studentId,
      email: entry.email,
      phone: entry.phone,
      participationType: entry.participationType,
      message: entry.message,
    });

    const next = [entry, ...submissions];
    setSubmissions(next);
    writeStorage(PARTICIPATION_STORAGE_KEY, next);
    setJustSubmitted(entry);
    reset({
      fullName: '',
      studentId: '',
      email: '',
      phone: '',
      participationType: values.participationType,
      message: '',
    });
    triggerHaptic('success', hapticsEnabled);
    onNotify(
      'success',
      sentRemote
        ? 'Đăng ký đã được gửi về email nhóm HUBS và lưu trên trình duyệt!'
        : 'Đã ghi nhận đăng ký trên trình duyệt (chưa gửi được về email lúc này).'
    );
  };

  return (
    <section
      id="tham-gia"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Explanation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="hubs-glass rounded-2xl border p-6 space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                06. Đăng ký tham gia hoạt động dự án
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Đồng hành cùng HUBS trong giai đoạn thử nghiệm tại ULIS
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Biểu mẫu này dành riêng cho việc đăng ký trải nghiệm Pilot, trở thành cộng tác viên hỗ trợ tại phòng hoặc gửi góp ý dài hạn — tách biệt hoàn toàn với biểu mẫu đặt ghế ngồi.
              </p>
            </div>

            <div className="space-y-3">
              {PARTICIPATION_OPTIONS.map((opt) => (
                <div
                  key={opt.value}
                  className="p-4 rounded-xl border hubs-glass"
                >
                  <p className="text-sm font-bold text-slate-950 dark:text-white">{opt.value}</p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {opt.desc}
                  </p>
                </div>
              ))}
            </div>

            {submissions.length > 0 && (
              <div className="p-4 rounded-xl border hubs-glass space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    Đăng ký đã lưu trên trình duyệt ({submissions.length})
                  </span>
                  <span className="text-slate-500 font-normal">Bản Demo</span>
                </div>
                <ul className="divide-y divide-slate-200/60 dark:divide-slate-700/60 text-xs">
                  {submissions.slice(0, 3).map((item) => (
                    <li key={item.id} className="py-2 flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                        {item.fullName} ({item.studentId})
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 shrink-0">
                        {item.participationType}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 rounded-2xl border hubs-glass p-6 sm:p-8 space-y-6 shadow-md">
            {justSubmitted && (
              <div className="p-4 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="text-xs sm:text-sm space-y-1">
                  <p className="font-bold">
                    Cảm ơn {justSubmitted.fullName} đã đăng ký tham gia HUBS!
                  </p>
                  <p>
                    Hình thức <strong className="font-semibold">{justSubmitted.participationType}</strong> đã được ghi nhận cục bộ với mã <span className="font-mono-tabular font-semibold">{justSubmitted.id}</span>.
                  </p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit, () => triggerHaptic('error', hapticsEnabled))}
              className="space-y-4"
            >
              <div>
                <span className="block text-xs font-semibold mb-2 text-slate-700 dark:text-slate-200">
                  Hình thức tham gia *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PARTICIPATION_OPTIONS.map((opt) => {
                    const active = selectedType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          triggerHaptic('light', hapticsEnabled);
                          setValue('participationType', opt.value, { shouldValidate: true });
                        }}
                        className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-colors ${
                          active
                            ? 'border-transparent'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                        style={
                          active
                            ? {
                                backgroundColor: 'var(--hubs-primary)',
                                color: 'var(--hubs-primary-contrast)',
                              }
                            : undefined
                        }
                      >
                        {opt.value}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="part-fullName" className="block text-xs font-semibold mb-1.5">
                    Họ và tên *
                  </label>
                  <input
                    id="part-fullName"
                    type="text"
                    placeholder="Trần Minh Anh"
                    {...register('fullName')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="part-studentId" className="block text-xs font-semibold mb-1.5">
                    MSSV *
                  </label>
                  <input
                    id="part-studentId"
                    type="text"
                    placeholder="23040567"
                    {...register('studentId')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.studentId && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.studentId.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="part-email" className="block text-xs font-semibold mb-1.5">
                    Email *
                  </label>
                  <input
                    id="part-email"
                    type="email"
                    placeholder="minhanh@vnu.edu.vn"
                    {...register('email')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="part-phone" className="block text-xs font-semibold mb-1.5">
                    Số điện thoại *
                  </label>
                  <input
                    id="part-phone"
                    type="tel"
                    placeholder="0987654321"
                    {...register('phone')}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="part-message" className="block text-xs font-semibold mb-1.5">
                  Lời nhắn thêm (tùy chọn)
                </label>
                <textarea
                  id="part-message"
                  rows={3}
                  placeholder="Chia sẻ khung giờ bạn thường đến Homies hoặc mong muốn đóng góp cho dự án..."
                  {...register('message')}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Thông tin đăng ký sẽ được gửi về email nhóm &amp; lưu bản sao trên trình duyệt.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Đang lưu đăng ký...' : 'Gửi đăng ký tham gia'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
