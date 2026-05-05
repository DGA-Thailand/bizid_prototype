import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../components/ui/Card";
import { TypographyHeader, TypographyP, TypographySubTitle } from "../components/ui/Typography";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAppStore } from "../lib/store";
import { mockCompanies } from "../lib/mockData";
import { ArrowLeft, Search, AlertCircle, CheckCircle2 } from "lucide-react";

export function AddBusiness() {
  const navigate = useNavigate();
  const { currentRole, setRole, addCompany, user } = useAppStore();
  const [taxId, setTaxId] = useState("");
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [foundCompany, setFoundCompany] = useState<typeof mockCompanies[0] | null>(null);
  const [isDirector, setIsDirector] = useState(false);

  const roleText = currentRole === "R2" ? "กรรมการผู้มีอำนาจลงนาม" : "ผู้รับมอบอำนาจ";

  const handleSearch = () => {
    setError("");
    setSearched(true);
    
    if (taxId.length !== 13) {
      setError("กรุณากรอกเลขทะเบียน 13 หลักให้ถูกต้อง");
      setFoundCompany(null);
      return;
    }

    const company = mockCompanies[taxId];
    if (company) {
      setFoundCompany(company);
      // Check if user is director
      const userIsDirector = company.directors.some(d => d === user?.name);
      setIsDirector(userIsDirector);
      if (userIsDirector) {
        setRole("R2");
      }
    } else {
      setFoundCompany(null);
    }
  };

  const handleAdd = () => {
    if (foundCompany && currentRole) {
      addCompany(foundCompany, currentRole);
      navigate("/business-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="flex justify-between items-center pb-4">
          <Button variant="ghost" className="px-0" onClick={() => navigate("/role-selection")}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            เปลี่ยนบทบาท
          </Button>
          <div className="text-right">
            <TypographyP className="font-medium text-neutral-20">ดำเนินการในฐานะ: {roleText}</TypographyP>
          </div>
        </header>

        <div>
          <TypographyHeader>เพิ่มนิติบุคคล</TypographyHeader>
          <TypographyP>กรอกเลขทะเบียนนิติบุคคลเพื่อตรวจสอบและเพิ่มเข้าสู่ Dashboard</TypographyP>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-20">เลขทะเบียนนิติบุคคล 13 หลัก</label>
              <div className="flex gap-2">
                <Input 
                  placeholder="เช่น 0105560000000" 
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  maxLength={13}
                  error={!!error}
                />
                <Button onClick={handleSearch} className="px-6">
                  <Search className="w-4 h-4 mr-2" />
                  ค้นหา
                </Button>
              </div>
              {error && <p className="text-sm text-danger-40 mt-1">{error}</p>}
              <div className="pt-3 border-t mt-4">
                <p className="text-xs text-neutral-40 mb-1">เลขทะเบียนสำหรับทดสอบ (Mock Data):</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-xs text-neutral-60">
                  <div className="flex gap-2">
                    <span className="font-mono bg-neutral-94 px-1.5 py-0.5 rounded">0105563333333</span>
                    <span>: พบข้อมูลกรรมการ (Pass)</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono bg-neutral-94 px-1.5 py-0.5 rounded">0105564444444</span>
                    <span>: ไม่พบข้อมูลกรรมการ (Fail)</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono bg-neutral-94 px-1.5 py-0.5 rounded">0105565555555</span>
                    <span>: สำหรับทดสอบมอบอำนาจ (R3)</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono bg-neutral-94 px-1.5 py-0.5 rounded">1111111111111</span>
                    <span>: ค้นหาไม่พบในระบบ</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {searched && !error && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {foundCompany ? (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{foundCompany.name}</CardTitle>
                      <CardDescription>เลขทะเบียน: {foundCompany.taxId}</CardDescription>
                    </div>
                    <div className="px-3 py-1 bg-positive-95 text-positive-40 rounded-full text-sm font-medium">
                      {foundCompany.status}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-neutral-98 p-4 rounded-lg">
                    <TypographySubTitle className="font-semibold mb-2">ข้อมูลนิติบุคคล</TypographySubTitle>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="text-neutral-60">ประเภท:</div><div className="col-span-2 text-neutral-20">{foundCompany.type}</div>
                      <div className="text-neutral-60">ที่ตั้ง:</div><div className="col-span-2 text-neutral-20">{foundCompany.address}</div>
                    </div>
                  </div>

                  {currentRole === "R2" && (
                    <div className={`p-4 rounded-lg border ${isDirector ? 'bg-positive-95 border-positive-20' : 'bg-danger-95 border-danger-40'}`}>
                      {isDirector ? (
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="text-positive-40 w-5 h-5 mt-0.5 flex-shrink-0" />
                          <div>
                            <TypographyP className="font-semibold text-positive-20">พบข้อมูลอำนาจลงนาม</TypographyP>
                            <TypographyP className="text-positive-20 text-sm">ท่านมีชื่อเป็นกรรมการผู้มีอำนาจลงนามของบริษัทนี้ในฐานข้อมูล DBD</TypographyP>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-3">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="text-danger-40 w-5 h-5 mt-0.5 flex-shrink-0" />
                            <div>
                              <TypographyP className="font-semibold text-danger-40">ไม่พบอำนาจลงนาม</TypographyP>
                              <TypographyP className="text-danger-40 text-sm">ระบบไม่พบว่าท่านเป็นกรรมการผู้มีอำนาจ อาจเกิดจากข้อมูลยังไม่อัปเดต</TypographyP>
                            </div>
                          </div>
                          <Button variant="secondary" onClick={() => setRole("R3")} className="self-start mt-2">
                            ดำเนินการในฐานะผู้รับมอบอำนาจแทน
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {currentRole === "R3" && (
                    <div className="p-4 rounded-lg border bg-info-95 border-info-20">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-info-50 w-5 h-5 mt-0.5 flex-shrink-0" />
                        <div>
                          <TypographyP className="font-semibold text-info-20">สิทธิ์การเข้าถึงในฐานะผู้รับมอบอำนาจ</TypographyP>
                          <ul className="list-disc ml-5 text-sm text-info-20 mt-2 space-y-1">
                            <li>สามารถดูข้อมูล public ของบริษัทได้</li>
                            <li>ดูประวัติคำขอที่ <b>ท่านเป็นผู้ยื่น</b> เท่านั้น</li>
                            <li>ต้องแนบหนังสือมอบอำนาจต่อ Transaction เมื่อยื่นคำขอ</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    onClick={handleAdd}
                    disabled={currentRole === "R2" && !isDirector}
                  >
                    เพิ่มบริษัทนี้และดำเนินการต่อ
                  </Button>
                </CardFooter>
              </Card>
            ) : (
              <Card className="border-warning-60 bg-warning-95">
                <CardContent className="pt-6 flex items-start gap-3">
                  <AlertCircle className="text-warning-60 w-5 h-5 mt-0.5" />
                  <div>
                    <TypographyP className="font-semibold text-warning-40">ไม่พบนิติบุคคล</TypographyP>
                    <TypographyP className="text-warning-40 text-sm">ไม่พบเลขทะเบียนนี้ในระบบฐานข้อมูลจำลอง (Mock data มีเฉพาะ: 0105560000000, 0105561111111, 0105562222222, 0105563333333, 0105564444444, 0105565555555)</TypographyP>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
