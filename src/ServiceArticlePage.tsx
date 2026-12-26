import { useEffect } from "react";
import { ArrowLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { ARTICLES_UPDATED, articleHref, serviceArticles } from "./serviceArticles";
import { translations } from "./translations";

const { hotline, email } = translations.vi.contact.info;
const telHref = `tel:${hotline.replace(/\s/g, "")}`;

export default function ServiceArticlePage() {
  const slug = window.location.pathname.replace(/^\/dich-vu\/?/, "").replace(/\/$/, "");
  const article = serviceArticles.find((item) => item.slug === slug);

  useEffect(() => {
    document.documentElement.lang = "vi";
    document.title = article ? `${article.title} | Avalue` : "Dịch vụ thẩm định giá | Avalue";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = article?.summary ?? "Các bài viết về dịch vụ thẩm định giá của Avalue.";
  }, [article]);

  const others = serviceArticles.filter((item) => item.slug !== slug);

  return (
    <div className="min-h-screen bg-light-gray">
      <header className="sticky top-0 z-50 h-[72px] bg-white border-b border-border-gray">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="/" aria-label="Trang chủ Avalue">
            <img src="/logo-avalue.png" alt="Avalue" className="h-10 sm:h-12 w-auto object-contain" />
          </a>
          <a href="/#contact" className="btn-primary whitespace-nowrap">Yêu cầu tư vấn</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <a href="/#services" className="inline-flex items-center gap-2 text-sm font-bold text-charcoal hover:text-primary mb-6">
          <ArrowLeft size={16} /> Dịch vụ Thẩm định giá
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
          {article ? (
            <article className="bg-white rounded-3xl border border-border-gray p-6 sm:p-10 lg:p-12 min-w-0">
              <p className="text-primary text-sm font-bold mb-3">{article.service}</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-dark leading-tight mb-4">{article.title}</h1>
              <p className="text-sm text-gray-500 mb-6">Cập nhật ngày {ARTICLES_UPDATED}</p>
              <p className="text-lg text-charcoal leading-relaxed border-l-4 border-primary pl-5 mb-10">{article.summary}</p>

              {article.sections.map((section) => (
                <section key={section.heading} className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold text-dark mb-4">{section.heading}</h2>
                  {section.paragraphs?.map((text) => (
                    <p key={text} className="text-charcoal leading-relaxed mb-4">{text}</p>
                  ))}
                  {section.table && (
                    <div className="overflow-x-auto my-5 rounded-xl border border-border-gray">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        <thead className="bg-light-gray text-dark">
                          <tr>
                            {section.table.head.map((cell) => (
                              <th key={cell} scope="col" className="px-4 py-3 font-bold">{cell}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("|")} className="border-t border-border-gray align-top">
                              {row.map((cell, i) => (
                                <td key={i} className={`px-4 py-3 leading-relaxed ${i === 0 ? "font-semibold text-dark" : "text-charcoal"}`}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.list && (
                    <ul className="list-disc pl-6 space-y-2 text-charcoal leading-relaxed marker:text-primary">
                      {section.list.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  )}
                </section>
              ))}

              <section className="border-t border-border-gray pt-6 text-sm text-gray-600 leading-relaxed">
                <h2 className="font-bold text-dark mb-3">Căn cứ pháp lý</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {article.references.map((ref) => <li key={ref}>{ref}</li>)}
                </ul>
                <p className="mt-4">Bài viết dùng để tham khảo. Kết quả của từng hồ sơ được xác định trong báo cáo và chứng thư thẩm định giá.</p>
              </section>
            </article>
          ) : (
            <div className="bg-white rounded-3xl border border-border-gray p-6 sm:p-10">
              <h1 className="text-3xl font-bold text-dark mb-3">Không tìm thấy bài viết</h1>
              <p className="text-charcoal">Chọn một bài trong danh sách dịch vụ của Avalue.</p>
            </div>
          )}

          <aside className="space-y-6 lg:sticky lg:top-[96px]">
            <div className="bg-dark text-white rounded-3xl p-6">
              <h2 className="text-lg font-bold mb-4">Liên hệ Avalue</h2>
              <a href={telHref} className="flex items-center gap-3 font-bold text-xl mb-3 hover:underline">
                <Phone size={20} className="shrink-0" /> {hotline}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-3 mb-5 hover:underline break-all">
                <Mail size={20} className="shrink-0" /> {email}
              </a>
              <a href="/#contact" className="block text-center bg-primary hover:bg-primary-dark rounded-xl px-5 py-3 font-bold transition-colors">Gửi yêu cầu tư vấn</a>
            </div>

            <nav aria-label="Bài viết khác" className="bg-white rounded-3xl border border-border-gray p-6">
              <h2 className="text-lg font-bold text-dark mb-3">Dịch vụ khác</h2>
              <ul>
                {others.map((item) => (
                  <li key={item.slug} className="border-b border-border-gray last:border-0">
                    <a href={articleHref(item.slug)} className="flex items-center justify-between gap-3 py-3 text-sm font-semibold text-charcoal hover:text-primary">
                      {item.service} <ChevronRight size={16} className="shrink-0 text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>

      <footer className="bg-white border-t border-border-gray px-4 py-5 text-center text-sm text-gray-500">
        © 2026 Avalue Valuation Intelligence
      </footer>
    </div>
  );
}
