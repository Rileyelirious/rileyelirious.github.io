type props = {
    source: string
};

export default function PdfViewer({source}: props) {
    return (
        <iframe src={source} title="PDF Viewer" className="w-3/4 h-200 mx-auto rounded-sm border-2 border-secondary hover:border-ink"/>
    );
}