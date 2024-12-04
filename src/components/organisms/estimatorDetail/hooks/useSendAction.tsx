import { pdf } from "@react-pdf/renderer";
import { Data, TypeData } from "../..";
import { SalesData } from "../../pdfGenerator/components/PackgeDetails";
import { usePdfGenerator } from "../../pdfGenerator/hooks/usePdfGenerator";

export const useSendAction = ({
  dataList,
  type,
  salesData,
}: {
  dataList: Data[];
  type: TypeData;
  salesData?: SalesData;
}) => {
  const { renderArrayDocument } = usePdfGenerator(salesData);

  const generatePdfBase64 = async (): Promise<string> => {
    const pdfDocument = renderArrayDocument(dataList, type);
    const pdfBlob = await pdf(pdfDocument).toBlob();

    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(pdfBlob);
    });
  };

  const template = `
    
  <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; color: #333;">
  <div style="max-width: 600px; margin: 8px auto; background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
    <!-- Logo -->
    <div style="text-align: center; margin-bottom: 20px;">
      <img alt="Logo da Empresa" style="max-width: 150px;" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAAuCAYAAACSwiTKAAAAAXNSR0IArs4c6QAABBNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDUuNC4wIj4KICAgPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICAgICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgICAgICAgICAgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iCiAgICAgICAgICAgIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIj4KICAgICAgICAgPHhtcE1NOkRlcml2ZWRGcm9tIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgPHN0UmVmOmluc3RhbmNlSUQ+eG1wLmlpZDpEMkJDRUFGQkU0NUIxMUUzQjJBNzk5Mjc0RUE1NzFGMTwvc3RSZWY6aW5zdGFuY2VJRD4KICAgICAgICAgICAgPHN0UmVmOmRvY3VtZW50SUQ+eG1wLmRpZDpEMkJDRUFGQ0U0NUIxMUUzQjJBNzk5Mjc0RUE1NzFGMTwvc3RSZWY6ZG9jdW1lbnRJRD4KICAgICAgICAgPC94bXBNTTpEZXJpdmVkRnJvbT4KICAgICAgICAgPHhtcE1NOkRvY3VtZW50SUQ+eG1wLmRpZDpEMkJDRUFGRUU0NUIxMUUzQjJBNzk5Mjc0RUE1NzFGMTwveG1wTU06RG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOkluc3RhbmNlSUQ+eG1wLmlpZDpEMkJDRUFGREU0NUIxMUUzQjJBNzk5Mjc0RUE1NzFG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">
    </div>

    <!-- Título -->
    <h1 style="text-align: center; color: #171F23; font-size: 24px; margin: 16px 0 8px;">
      Pacotes de Viagens
    </h1>

    <!-- Subtítulo -->
    <p style="text-align: center; font-size: 12px; color: rgb(17, 24, 39); margin-bottom: 24px;">
      Explore destinos incríveis.
    </p>

    <!-- Conteúdo Principal -->
    <p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;">
      Caro cliente,
    </p>
    <p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;">
      Estamos entusiasmados por lhe apresentar as melhores propostas para as suas próximas viagens. 
      Os nossos pacotes incluem estadias em hotéis de qualidade, experiências locais e todos os detalhes necessários para que possa relaxar e aproveitar ao máximo.
    </p>
    <p style="font-size: 14px; line-height: 1.5; margin-bottom: 16px;">
      Consulte as opções no ficheiro em anexo. Garantimos a melhor relação qualidade-preço e o compromisso de oferecer-lhe uma viagem inesquecível.
    </p>

    <!-- Termos e Condições -->
    <hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;">
    <p style="font-size: 10px; color: rgb(117, 124, 139); line-height: 1.5; text-align: justify;">
      Termos e Condições: As informações fornecidas nos pacotes estão sujeitas a alterações sem aviso prévio. 
      As reservas estão sujeitas à disponibilidade no momento da confirmação. Para mais detalhes, consulte o nosso website ou entre em contacto com a nossa equipa.
    </p>
  </div>
</body>

  `;

  const generateEmlFile = async (): Promise<string> => {
    const pdfBase64 = await generatePdfBase64();
    const pdfContent = pdfBase64.split(",")[1];

    return `Content-Type: multipart/mixed; boundary="===============2590500435197779653=="
MIME-Version: 1.0
To: teste@teste.pt
Subject: Default subject
X-Unsent: 1

--===============2590500435197779653==
Content-Type: text/html; charset="UTF-8"
MIME-Version: 1.0
Content-Transfer-Encoding: 7bit

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Example</title>
</head>
${template}
</html>

--===============2590500435197779653==
Content-Type: application/octet-stream
MIME-Version: 1.0
Content-Transfer-Encoding: base64
Content-Disposition: attachment; filename=attachment.pdf

${pdfContent}
--===============2590500435197779653==--`;
  };

  return { generateEmlFile };
};
