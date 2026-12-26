import { CloudUpload, FolderOpen, Lock, MonitorSmartphone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import { AuthFormHeader } from "../components/AuthFormHeader";
import { AuthShowcasePanel } from "../components/AuthShowcasePanel";
import type { ShowcaseFeature } from "../components/AuthShowcasePanel";
import { AuthSplitLayout } from "../components/AuthSplitLayout";
import { RegisterForm } from "../components/RegisterForm";
import { RegisterSuccess } from "../components/RegisterSuccess";

// 👉 Para usar a SUA imagem: coloque o arquivo em "public/images/" e troque o caminho abaixo.
const REGISTER_HERO_IMAGE = "/images/auth-register-hero.svg";

const FEATURES: ShowcaseFeature[] = [
  {
    icon: CloudUpload,
    title: "Armazenamento seguro",
    description: "Suas fotos protegidas na nuvem com total segurança.",
  },
  {
    icon: FolderOpen,
    title: "Álbuns organizados",
    description: "Organize suas memórias do seu jeito.",
  },
  {
    icon: MonitorSmartphone,
    title: "Acesse de qualquer lugar",
    description: "Disponível em todos os seus dispositivos.",
  },
];

export function RegisterPage() {
  // Guarda o e-mail cadastrado; quando existe, mostramos a tela "Verifique seu e-mail"
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  return (
    <AuthSplitLayout
      topLink={
        <>
          Já tem uma conta?{" "}
          <Link
            to="/login"
            className="rounded font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Entrar
          </Link>
        </>
      }
      showcase={
        <AuthShowcasePanel
          tone="light"
          imageSrc={REGISTER_HERO_IMAGE}
          heading={
            <>
              Suas memórias,
              <br />
              <span className="text-primary">sempre com você.</span>
            </>
          }
          description="Armazene, organize e reviva suas melhores fotos de qualquer lugar, com segurança e praticidade."
          features={FEATURES}
          footerNote={{
            icon: Lock,
            text: "Seus momentos merecem ser guardados para sempre.",
          }}
        />
      }
    >
      {registeredEmail ? (
        <>
          <title>Verifique seu e-mail | PicNest</title>
          <RegisterSuccess email={registeredEmail} />
        </>
      ) : (
        <>
          <title>Criar conta | PicNest</title>
          <AuthFormHeader
            title="Criar conta"
            subtitle="Comece agora e guarde suas memórias."
          />
          <RegisterForm onSuccess={setRegisteredEmail} />
        </>
      )}
    </AuthSplitLayout>
  );
}
