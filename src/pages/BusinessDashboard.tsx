import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../components/ui/Card";
import { TypographyHeader, TypographyP, TypographyTitle } from "../components/ui/Typography";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { useAppStore, Company } from "../lib/store";
import { Building2, Plus, ArrowLeft, ArrowRight, FileText, UserCircle, Home } from "lucide-react";

export function BusinessDashboard() {
  const navigate = useNavigate();
  const { user, myCompanies, selectCompany, setRole, applications } = useAppStore();
  const [viewState, setViewState] = useState<"list" | "detail">("list");
  const { selectedCompany } = useAppStore();

  const handleSelectCompany = (company: Company) => {
    selectCompany(company);
    const role = myCompanies.find(c => c.company.taxId === company.taxId)?.role;
    if (role) setRole(role);
    setViewState("detail");
  };

  const handleApplyNew = () => {
    navigate("/license-application");
  };

  if (viewState === "detail" && selectedCompany) {
    const roleForThisCompany = myCompanies.find(c => c.company.taxId === selectedCompany.taxId)?.role;
    
    // R2 sees all applications for company, R3 sees only theirs
    const visibleApplications = applications.filter(app => {
      if (app.companyId !== selectedCompany.taxId) return false;
      if (roleForThisCompany === "R3") return app.applicantName === user?.name;
      return true; // R2 sees all
    });

    return (
      <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <header className="flex justify-between items-center pb-4">
            <Button variant="ghost" className="px-0" onClick={() => setViewState("list")}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              กลับหน้าหลักธุรกิจ
            </Button>
            <div className="text-right">
              <div 
                className="flex items-center justify-end gap-1 font-medium text-neutral-20 cursor-pointer hover:text-primary-30-base transition-colors" 
                onClick={() => setViewState("list")}
              >
                <Home className="w-4 h-4" />
                <span>{user?.name}</span>
              </div>
              <TypographyP className="text-xs text-neutral-60">ID: {user?.idCard}</TypographyP>
            </div>
          </header>

          <div className="flex justify-between items-end">
            <div>
              <TypographyHeader>{selectedCompany.name}</TypographyHeader>
              <TypographyP>เลขทะเบียน: {selectedCompany.taxId} • สถานะ: <span className="text-positive-40">{selectedCompany.status}</span></TypographyP>
            </div>
            <Button onClick={handleApplyNew}>ยื่นขอใบอนุญาตใหม่</Button>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>คำขอที่รอดำเนินการ</CardTitle>
                <CardDescription>
                  {roleForThisCompany === "R2" 
                    ? "แสดงคำขอที่อยู่ระหว่างดำเนินการทั้งหมดของบริษัทนี้" 
                    : "แสดงเฉพาะคำขอที่ท่านเป็นผู้ยื่นเท่านั้น"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {visibleApplications.filter(app => app.status !== "อนุมัติแล้ว").length === 0 ? (
                  <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 bg-neutral-94 rounded-full flex items-center justify-center text-neutral-60">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <TypographyP>ไม่มีคำขอที่รอดำเนินการ</TypographyP>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {visibleApplications.filter(app => app.status !== "อนุมัติแล้ว").map(app => (
                      <div key={app.id} className="p-4 border rounded-lg flex justify-between items-center bg-neutral-100 hover:shadow-sm transition-shadow cursor-pointer border-l-4 border-l-warning-40">
                        <div className="space-y-1">
                          <TypographyTitle>{app.licenseName}</TypographyTitle>
                          <TypographyP className="text-sm">ผู้ยื่น: {app.applicantName} ({app.applicantRole}) • วันที่ยื่น: {app.date} {app.poaType ? `• แนบ POA: ${app.poaType}` : ''}</TypographyP>
                          <TypographyP className="text-xs text-neutral-60">Ref: {app.id}</TypographyP>
                        </div>
                        <Badge variant="warning">{app.status}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ใบอนุญาตที่ได้รับแล้ว</CardTitle>
                <CardDescription>
                  {roleForThisCompany === "R2" 
                    ? "ใบอนุญาตต่างๆ ที่บริษัทมีอยู่แล้ว" 
                    : "ใบอนุญาตที่คุณมีส่วนเกี่ยวข้องในการยื่น"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {visibleApplications.filter(app => app.status === "อนุมัติแล้ว").length === 0 ? (
                  <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 bg-neutral-94 rounded-full flex items-center justify-center text-neutral-60">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <TypographyP>ยังไม่มีใบอนุญาตที่ได้รับอนุมัติ</TypographyP>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {visibleApplications.filter(app => app.status === "อนุมัติแล้ว").map(app => (
                      <div key={app.id} className="p-4 border rounded-lg flex justify-between items-center bg-positive-95 hover:shadow-sm transition-shadow cursor-pointer border-l-4 border-l-positive-40">
                        <div className="space-y-1">
                          <TypographyTitle className="text-positive-20">{app.licenseName}</TypographyTitle>
                          <TypographyP className="text-sm">อนุมัติเมื่อ: {app.date}</TypographyP>
                          <TypographyP className="text-xs text-neutral-60">Ref: {app.id}</TypographyP>
                        </div>
                        <Badge variant="success">อนุมัติแล้ว</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex justify-between items-center pb-4 border-b">
          <TypographyHeader className="text-primary-30-base text-2xl">ONE ID Portal</TypographyHeader>
          <div className="flex gap-4 items-center">
             <div className="text-right">
              <div 
                className="flex items-center justify-end gap-1 font-medium text-neutral-20 cursor-pointer hover:text-primary-30-base transition-colors" 
                onClick={() => navigate("/business-dashboard")}
              >
                <Home className="w-4 h-4" />
                <span>{user?.name}</span>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate("/role-selection")}>เปลี่ยนบทบาท</Button>
          </div>
        </header>

        <div className="flex justify-between items-center">
          <div>
            <TypographyHeader>My Businesses</TypographyHeader>
            <TypographyP>นิติบุคคลที่คุณได้เชื่อมโยงและสามารถเป็นตัวแทนดำเนินการได้</TypographyP>
          </div>
          <Button onClick={() => navigate("/add-business")}>
            <Plus className="w-4 h-4 mr-2" />
            เพิ่มนิติบุคคล
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* R1: Personal Card */}
          <Card 
            className="cursor-pointer hover:border-primary-30-base hover:shadow-custom transition-all group"
            onClick={() => navigate("/personal-dashboard")}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    <UserCircle className="w-5 h-5 text-neutral-40" />
                    ในนามบุคคลธรรมดา
                  </CardTitle>
                  <CardDescription>ดำเนินการในนามตนเอง ({user?.name})</CardDescription>
                </div>
                <Badge variant="outline">บุคคลธรรมดา</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center text-sm text-neutral-60 mt-4 border-t pt-4">
                <span>ใบอนุญาตส่วนบุคคล / คำขอต่างๆ</span>
                <ArrowRight className="w-4 h-4 text-primary-30-base opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </CardContent>
          </Card>

          {/* R2 and R3 Companies */}
          {myCompanies.map((mc, idx) => (
            <Card 
              key={idx} 
              className="cursor-pointer hover:border-primary-30-base hover:shadow-custom transition-all group"
              onClick={() => handleSelectCompany(mc.company)}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle>{mc.company.name}</CardTitle>
                    <CardDescription>เลขทะเบียน: {mc.company.taxId}</CardDescription>
                  </div>
                  <Badge variant={mc.role === "R2" ? "primary" : "warning"}>
                    {mc.role === "R2" ? "กรรมการ" : "ผู้รับมอบอำนาจ"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center text-sm text-neutral-60 mt-4 border-t pt-4">
                  <span>ประเภท: {mc.company.type}</span>
                  <ArrowRight className="w-4 h-4 text-primary-30-base opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
