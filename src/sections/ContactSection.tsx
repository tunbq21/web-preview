import React from 'react';
import { ArrowRight, ExternalLink, Mail, MapPin, MessageSquarePlus, Phone, Users } from 'lucide-react';
import { PROJECT_INFO } from '../data/project';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="lien-he"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            10. Thông tin liên hệ & Địa điểm triển khai
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Kết nối với Nhóm 41 (C4RT1S) tại ULIS – ĐHQGHN
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Thông tin địa điểm triển khai hệ thống HUBS tại khuôn viên Trường Đại học Ngoại ngữ – ĐHQGHN cùng các kênh tương tác trực tiếp ngay trên trang.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact Info & Quick Actions */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border hubs-glass flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-5">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Thông tin dự án HUBS
              </h3>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 shrink-0 mt-1 text-slate-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Địa chỉ</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      {PROJECT_INFO.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 shrink-0 mt-1 text-slate-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Điện thoại</p>
                    <p className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100">
                      {PROJECT_INFO.phonePlaceholder}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 shrink-0 mt-1 text-slate-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email liên hệ</p>
                    <p className="font-medium text-slate-900 dark:text-slate-100 break-all">
                      {PROJECT_INFO.emailPlaceholder}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ExternalLink className="w-4 h-4 shrink-0 mt-1 text-slate-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Fanpage dự án (Mẫu)</p>
                    <a
                      href={PROJECT_INFO.fanpagePlaceholder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:opacity-80"
                      style={{ color: 'var(--hubs-primary)' }}
                    >
                      Fanpage HUBS — Homies ULIS (Liên kết mẫu)
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Tương tác nhanh cùng dự án
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href="#tham-gia"
                  className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 flex-1"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Đăng ký tham gia</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#danh-gia"
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2 flex-1 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                  <span>Gửi đánh giá</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right ULIS Google Maps Embed */}
          <div className="lg:col-span-7 rounded-2xl border hubs-glass overflow-hidden flex flex-col shadow-sm">
            <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[280px] w-full bg-slate-100 dark:bg-slate-800">
              <iframe
                title="Bản đồ Trường Đại học Ngoại ngữ – ĐHQGHN (Số 2 Phạm Văn Đồng)"
                src="https://www.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Ngo%E1%BA%A1i+ng%E1%BB%AF+-+%C4%90HQGHN,+S%E1%BB%91+2+Ph%E1%BA%A1m+V%C4%83n+%C4%90%E1%BB%93ng,+C%E1%BA%A7u+Gi%E1%BA%A5y,+H%C3%A0+N%E1%BB%99i&output=embed"
                className="w-full h-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="px-5 py-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              Trường Đại học Ngoại ngữ – ĐHQGHN · Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
