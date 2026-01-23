from pdfreader import SimplePDFViewer
import docx

class ParsingService:
    @staticmethod
    def parse_pdf(file_path: str) -> str:
        text = ""
        try:
            with open(file_path, 'rb') as f:
                viewer = SimplePDFViewer(f)
                for canvas in viewer:
                    text += "".join(canvas.strings)
        except Exception as e:
            print(f"Error parsing PDF: {e}")
        return text

    @staticmethod
    def parse_docx(file_path: str) -> str:
        text = ""
        try:
            doc = docx.Document(file_path)
            for para in doc.paragraphs:
                text += para.text + "\n"
        except Exception as e:
            print(f"Error parsing DOCX: {e}")
        return text

    def parse_resume(self, file_path: str, file_extension: str) -> str:
        if file_extension.lower() == 'pdf':
            return self.parse_pdf(file_path)
        elif file_extension.lower() in ['docx', 'doc']:
            return self.parse_docx(file_path)
        return ""
