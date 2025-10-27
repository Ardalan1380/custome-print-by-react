import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import PrintContent from "./components/PrintContent";

function App() {
  const contentRef = useRef<any>(null);
  const hiddenRef = useRef<any>(true);
  const printRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef: contentRef,
    pageStyle: `
      @page { size: A4; margin: 12mm; }
      @media print {
        html, body { height: auto !important; }
      }
    `,
    onAfterPrint: () => {
      hiddenRef.current = true;
    },
    onBeforePrint: async () => {
      hiddenRef.current = true;
    },
  });
  return (
    <div className="flex justify-center items-center m-auto min-h-[100vh]">
      <button
        onClick={() => {
          reactToPrintFn();
          hiddenRef.current = false;
        }}
        className="bg-gray-700 text-white rounded-xl p-3 font-semibold cursor-pointer gap-2"
      >
        چاپ (print)
      </button>
      <div ref={contentRef}>
        <div ref={printRef} className="hidden print:block" aria-hidden>
          <PrintContent />
        </div>
      </div>
    </div>
  );
}

export default App;
