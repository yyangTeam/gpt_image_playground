import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { useCloseOnEscape } from '../hooks/useCloseOnEscape'
import { usePreventBackgroundScroll } from '../hooks/usePreventBackgroundScroll'

interface HelpModalProps {
  onClose: () => void
}

export default function HelpModal({ onClose }: HelpModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  useCloseOnEscape(true, onClose)
  usePreventBackgroundScroll(true, modalRef)

  return createPortal(
    <div
      data-no-drag-select
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-overlay-in" />
      <div
        ref={modalRef}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/50 bg-white/95 p-5 shadow-2xl ring-1 ring-black/5 animate-modal-in dark:border-white/[0.08] dark:bg-gray-900/95 dark:ring-white/10 flex flex-col max-h-[85vh] custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            操作指南
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/[0.06] dark:hover:text-gray-200"
              aria-label="关闭"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain text-sm text-gray-600 dark:text-gray-300 space-y-5 custom-scrollbar pr-2">
          <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-400/20 dark:bg-blue-400/10">
            <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
              使用方式
            </h4>
            <ol className="list-decimal pl-4 space-y-2">
              <li>点击右上角设置按钮，打开 API 配置。</li>
              <li>填写你的 API Key。</li>
              <li>
                将 API URL 设置为
                <code className="mx-1 rounded bg-white px-1.5 py-0.5 font-mono text-[13px] text-blue-700 ring-1 ring-blue-100 dark:bg-white/[0.08] dark:text-blue-200 dark:ring-white/10">https://yyyzzz.cc.cd</code>
                。
              </li>
            </ol>
          </section>

          <section>
            <h4 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
              重点配置
            </h4>
            <div className="space-y-3">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-300/25 dark:bg-amber-300/10">
                <p className="font-medium text-amber-800 dark:text-amber-200">API URL 不需要添加任何后缀。</p>
                <p className="mt-1 text-amber-700/90 dark:text-amber-100/80">只填写上面的域名即可，不要在末尾追加 <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[12px] dark:bg-white/[0.08]">/v1</code>、<code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[12px] dark:bg-white/[0.08]">/images</code> 或其他路径。</p>
              </div>
              <ul className="list-disc pl-4 space-y-2">
                <li>
                  API 接口选择默认的
                  <strong className="mx-1 font-semibold text-blue-600 dark:text-blue-300">Images API（v1/images）</strong>
                  。
                </li>
                <li>
                  模型填写
                  <code className="mx-1 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[13px] text-gray-800 dark:bg-white/[0.08] dark:text-gray-100">gpt-image-2</code>
                  。
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body
  )
}
