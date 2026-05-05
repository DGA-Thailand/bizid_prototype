
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { TypographyHeader, TypographyP } from "../components/ui/Typography";
import { useAppStore, Role } from "../lib/store";
import { UserCircle, Building2, FileKey, Home } from "lucide-react";

export function RoleSelection() {
  const navigate = useNavigate();
  const { user, setRole } = useAppStore();

  const handleSelectRole = (role: Role) => {
    setRole(role);
    if (role === "R1") {
      navigate("/personal-dashboard");
    } else {
      navigate("/add-business");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b pb-4">
          <TypographyHeader className="text-primary-30-base text-2xl">ONE ID Portal</TypographyHeader>
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center justify-end gap-1 font-medium text-neutral-20 cursor-pointer hover:text-primary-30-base transition-colors" 
              onClick={() => navigate("/business-dashboard")}
            >
              <Home className="w-4 h-4" />
              <span>{user?.name}</span>
            </div>
          </div>
        </header>

        <div className="text-center space-y-2 py-8">
          <TypographyHeader>วันนี้ท่านต้องการดำเนินการในฐานะใด?</TypographyHeader>
          <TypographyP>เลือกบทบาทเพื่อเข้าถึงข้อมูลและยื่นคำขอใบอนุญาตที่เกี่ยวข้อง</TypographyP>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            className="cursor-pointer hover:border-primary-30-base hover:shadow-custom transition-all group"
            onClick={() => handleSelectRole("R1")}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary-95 flex items-center justify-center group-hover:bg-primary-30-base transition-colors">
                <UserCircle className="w-8 h-8 text-primary-30-base group-hover:text-white" />
              </div>
              <CardTitle>บุคคลธรรมดา</CardTitle>
              <CardDescription>ยื่นขอใบอนุญาตในนามตนเอง ไม่เกี่ยวกับนิติบุคคล</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:border-secondary-40-main hover:shadow-custom transition-all group"
            onClick={() => handleSelectRole("R2")}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-secondary-95 flex items-center justify-center group-hover:bg-secondary-40-main transition-colors">
                <Building2 className="w-8 h-8 text-secondary-40-main group-hover:text-white" />
              </div>
              <CardTitle>กรรมการผู้มีอำนาจลงนาม</CardTitle>
              <CardDescription>ดำเนินการแทนบริษัทในฐานะกรรมการ</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:border-warning-60 hover:shadow-custom transition-all group"
            onClick={() => handleSelectRole("R3")}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-warning-95 flex items-center justify-center group-hover:bg-warning-60 transition-colors">
                <FileKey className="w-8 h-8 text-warning-60 group-hover:text-white" />
              </div>
              <CardTitle>ผู้รับมอบอำนาจ</CardTitle>
              <CardDescription>ดำเนินการแทนบริษัทโดยมีหนังสือมอบอำนาจ</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}
