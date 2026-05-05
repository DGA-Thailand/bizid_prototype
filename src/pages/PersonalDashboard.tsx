
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { TypographyHeader, TypographyP, TypographyTitle } from "../components/ui/Typography";
import { Button } from "../components/ui/Button";
import { useAppStore } from "../lib/store";
import { FileText, ArrowLeft, Home } from "lucide-react";

export function PersonalDashboard() {
  const navigate = useNavigate();
  const { user, applications } = useAppStore();

  const myR1Applications = applications.filter(app => app.applicantRole === "R1" && app.applicantName === user?.name);

  return (
    <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex justify-between items-center pb-4">
          <Button variant="ghost" className="px-0" onClick={() => navigate("/role-selection")}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            เปลี่ยนบทบาท
          </Button>
          <div className="text-right">
            <div 
              className="flex items-center justify-end gap-1 font-medium text-neutral-20 cursor-pointer hover:text-primary-30-base transition-colors" 
              onClick={() => navigate("/business-dashboard")}
            >
              <Home className="w-4 h-4" />
              <span>{user?.name}</span>
            </div>
            <TypographyP className="text-xs text-neutral-60">ID: {user?.idCard}</TypographyP>
          </div>
        </header>

        <div>
          <TypographyHeader>Personal Dashboard</TypographyHeader>
          <TypographyP>รายการใบอนุญาตและคำขอในนามบุคคลธรรมดา</TypographyP>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>ใบอนุญาตและคำขอของฉัน</CardTitle>
          </CardHeader>
          <CardContent>
            {myR1Applications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-neutral-94 rounded-full flex items-center justify-center text-neutral-60">
                  <FileText className="w-8 h-8" />
                </div>
                <div>
                  <TypographyTitle>ท่านยังไม่มีใบอนุญาตที่ดำเนินการ</TypographyTitle>
                  <TypographyP>คุณสามารถยื่นขอใบอนุญาตใหม่ได้โดยคลิกปุ่มด้านล่าง</TypographyP>
                </div>
                <Button onClick={() => navigate("/license-application")} className="mt-4">
                  ยื่นขอใบอนุญาตใหม่
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {myR1Applications.map(app => (
                  <div key={app.id} className="p-4 border rounded-lg flex justify-between items-center bg-neutral-100">
                    <div className="space-y-1">
                      <TypographyTitle>{app.licenseName}</TypographyTitle>
                      <TypographyP className="text-sm">วันที่ยื่น: {app.date}</TypographyP>
                      <TypographyP className="text-xs text-neutral-60">Ref: {app.id}</TypographyP>
                    </div>
                    <div className="bg-warning-95 text-warning-40 px-3 py-1 rounded-full text-xs font-semibold">
                      {app.status}
                    </div>
                  </div>
                ))}
                <div className="pt-4 flex justify-center">
                  <Button onClick={() => navigate("/license-application")}>
                    ยื่นขอใบอนุญาตใหม่
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
