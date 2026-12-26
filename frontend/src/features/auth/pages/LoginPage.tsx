import { CloudUpload, FolderOpen, MonitorSmartphone } from "lucide-react";
import { Link } from "react-router";

import { AuthFormHeader } from "../components/AuthFormHeader";
import { AuthShowcasePanel } from "../components/AuthShowcasePanel";
import type { ShowcaseFeature } from "../components/AuthShowcasePanel";
import { AuthSplitLayout } from "../components/AuthSplitLayout";
import { LoginForm } from "../components/LoginForm";

// 👉 Para usar a SUA imagem: coloque o arquivo em "public/images/" e troque o caminho abaixo.
const LOGIN_HERO_IMAGE = "/images/auth-login-hero.svg";

const FEATURES: ShowcaseFeature[] = [
  {
    icon: CloudUpload,
    title: "Seus momentos seguros",
    description: "Armazenamento protegido na nuvem com total segurança.",
  },
  {
    icon: FolderOpen,
    title: "Álbuns organizados",
    description: "Encontre suas memórias com facilidade.",
  },
  {
    icon: MonitorSmartphone,
    title: "Acesse de qualquer lugar",
    description: "Disponível em todos os seus dispositivos.",
  },
];

export function LoginPage() {
  return (
    <AuthSplitLayout
      topLink={
        <>
          Não tem uma conta?{" "}
          <Link
            to="/register"
            className="rounded font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Cadastre-se
          </Link>
        </>
      }
      showcase={
        <AuthShowcasePanel
          tone="dark"
          imageSrc={LOGIN_HERO_IMAGE}
          heading={
            <>
              Bem-vindo de volta!
              <br />
              <span className="text-secondary">Que bom ter você</span> aqui.
            </>
          }
          description="Acesse sua conta e continue guardando e revivendo suas melhores memórias."
          features={FEATURES}
        />
      }
    >
      <title>Entrar | PicNest</title>
      <AuthFormHeader
        title="Entrar na sua conta"
        subtitle="Acesse suas memórias e continue de onde parou."
      />
      <LoginForm />
    </AuthSplitLayout>
  );
}
