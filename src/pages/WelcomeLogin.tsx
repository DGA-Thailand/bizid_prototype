
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { TypographyHeader, TypographyP } from "../components/ui/Typography";
import { useAppStore } from "../lib/store";

export function WelcomeLogin() {
  const navigate = useNavigate();
  const { login } = useAppStore();

  const handleLogin = () => {
    // Mock login process
    login();
    navigate("/role-selection");
  };

  return (
    <div className="min-h-screen bg-neutral-98 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <TypographyHeader className="text-primary-30-base">ONE ID</TypographyHeader>
          <TypographyHeader>Business Entity Portal</TypographyHeader>
          <TypographyP>ยื่นขอใบอนุญาตในนามตนเองหรือนิติบุคคลแบบเบ็ดเสร็จ</TypographyP>
        </div>

        <Card className="shadow-custom-lg">
          <CardHeader>
            <CardTitle>เข้าสู่ระบบ (Login)</CardTitle>
            <CardDescription>กรุณาเลือกช่องทางยืนยันตัวตนดิจิทัลของคุณ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" onClick={() => handleLogin()}>
              Login ด้วย ThaiD
            </Button>
            <Button className="w-full" variant="secondary" onClick={() => handleLogin()}>
              Login ด้วย ทางรัฐ ID
            </Button>
            
            <div className="text-center mt-6">
              <Button variant="link" className="text-sm">
                ยังไม่มี digital ID?
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
