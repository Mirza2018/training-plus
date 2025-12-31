// components/TermsContent.jsx
import DOMPurify from "dompurify";
const TermsContent = ({ htmlContent }) => {
  if (!htmlContent) return null;

  return (
    <div
      className="prose prose-lg max-w-none
                 prose-headings:font-semibold
                 prose-headings:text-gray-900
                 prose-li:ml-4"
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(htmlContent),
      }}
    />
  );
};

export default TermsContent;
