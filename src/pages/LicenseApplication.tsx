import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../components/ui/Card";
import { TypographyHeader, TypographyP, TypographyTitle } from "../components/ui/Typography";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { useAppStore } from "../lib/store";
import { mockCategories } from "../lib/mockData";
import { ArrowLeft, CheckCircle2, AlertCircle, FileKey, Check, ShieldCheck } from "lucide-react";

export function LicenseApplication() {
  const navigate = useNavigate();
  const { currentRole, selectedCompany, user, addApplication } = useAppStore();
  
  const [step, setStep] = useState<number>(8); // 8: Select Category, 10: ePOA(R3), 9: Form, 11: Review, 12: Success
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Form state mock
  const [formData, setFormData] = useState({ description: "", contact: "" });
  
  // ePOA state
  const [ePoaStatus, setEPoaStatus] = useState<"none" | "linking" | "success" | "manual">("none");

  const goBack = () => {
    if (step === 8) {
      if (currentRole === "R1") navigate("/personal-dashboard");
      else navigate("/business-dashboard");
    } else if (step === 10) {
      setStep(8);
    } else if (step === 9) {
      if (currentRole === "R3") setStep(10);
      else setStep(8);
    } else if (step === 11) {
      setStep(9);
    }
  };

  const handleNext = () => {
    if (step === 8 && selectedCategory) {
      if (currentRole === "R3") setStep(10);
      else setStep(9);
    }
    else if (step === 10) setStep(9);
    else if (step === 9) setStep(11);
    else if (step === 11) {
      submitApplication();
      setStep(12);
    }
  };

  const submitApplication = () => {
    const categoryName = mockCategories.find(c => c.id === selectedCategory)?.name || "Unknown License";
    const poaString = currentRole === "R3" ? (ePoaStatus === "success" ? "IDSP ePOA" : "อัปโหลดเอกสารทั่วไป") : undefined;
    
    addApplication({
      id: `APP-2026-${Math.floor(Math.random() * 900) + 100}`,
      companyId: currentRole === "R1" ? "" : (selectedCompany?.taxId || ""),
      applicantRole: currentRole || "R1",
      applicantName: user?.name || "",
      licenseName: categoryName,
      status: "รอตรวจสอบ",
      date: new Date().toISOString().split('T')[0],
      poaType: poaString
    });
  };

  const linkIDSP = () => {
    setEPoaStatus("linking");
    setTimeout(() => {
      setEPoaStatus("success");
    }, 1500);
  };

  const contextTitle = currentRole === "R1" 
    ? "ดำเนินการในนาม: ตนเอง (บุคคลธรรมดา)"
    : `ดำเนินการในนาม: ${selectedCompany?.name} (${currentRole === "R2" ? "กรรมการ" : "ผู้รับมอบอำนาจ"})`;

  return (
    <div className="min-h-screen bg-neutral-98 p-6 lg:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {step < 12 && (
          <header className="flex justify-between items-center pb-4 border-b border-neutral-90">
            <Button variant="ghost" className="px-0" onClick={goBack}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              ย้อนกลับ
            </Button>
            <div className="text-right">
              <TypographyP className="font-medium text-neutral-20 text-sm">{contextTitle}</TypographyP>
            </div>
          </header>
        )}

        {/* Step 8: เลือกประเภทใบอนุญาต */}
        {step === 8 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <TypographyHeader>เลือกประเภทใบอนุญาต (S-08)</TypographyHeader>
              <TypographyP>เลือกใบอนุญาตที่ต้องการยื่นขอ</TypographyP>
            </div>
            <div className="space-y-4">
              {mockCategories.map((cat) => (
                <Card 
                  key={cat.id} 
                  className={`cursor-pointer transition-all ${selectedCategory === cat.id ? "border-primary-30-base ring-1 ring-primary-30-base bg-primary-99" : "hover:border-primary-30-base hover:shadow-sm"}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <CardHeader className="py-4 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-base">{cat.name}</CardTitle>
                      <CardDescription>หน่วยงาน: {cat.agency}</CardDescription>
                    </div>
                    {selectedCategory === cat.id && <CheckCircle2 className="text-primary-30-base" />}
                  </CardHeader>
                </Card>
              ))}
            </div>
            <div className="flex justify-end">
              <Button onClick={handleNext} disabled={!selectedCategory}>ถัดไป</Button>
            </div>
          </div>
        )}

        {/* Step 9: กรอกข้อมูลคำขอ */}
        {step === 9 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <TypographyHeader>กรอกข้อมูลคำขอ (S-09)</TypographyHeader>
              <TypographyP>ใบอนุญาต: {mockCategories.find(c => c.id === selectedCategory)?.name}</TypographyP>
            </div>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">รายละเอียดการขออนุญาต</label>
                  <Input 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                    placeholder="ระบุรายละเอียด..." 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">เบอร์โทรศัพท์ติดต่อ</label>
                  <Input 
                    value={formData.contact} 
                    onChange={e => setFormData({...formData, contact: e.target.value})} 
                    placeholder="08X-XXX-XXXX" 
                  />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button onClick={handleNext}>ถัดไป</Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {/* Step 10: แนบหนังสือมอบอำนาจ (R3 เท่านั้น) */}
        {step === 10 && currentRole === "R3" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <TypographyHeader>หนังสือมอบอำนาจ (S-10)</TypographyHeader>
              <TypographyP>กรุณาแนบหนังสือมอบอำนาจหรือดึงข้อมูลจาก IDSP ก่อนดำเนินการกรอกคำขอ</TypographyP>
            </div>

            {ePoaStatus === "none" || ePoaStatus === "linking" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-primary-20 bg-primary-99">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary-90 text-primary-20 rounded-full flex items-center justify-center mb-4">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <CardTitle>ใช้ ePOA จาก IDSP</CardTitle>
                    <CardDescription>แนะนำ! เชื่อมต่อและดึงข้อมูลหนังสือมอบอำนาจอิเล็กทรอนิกส์จากระบบของ ETDA โดยอัตโนมัติ</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button className="w-full" onClick={linkIDSP} loading={ePoaStatus === "linking"}>
                      เชื่อมต่อกับ ETDA IDSP
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 bg-neutral-94 text-neutral-40 rounded-full flex items-center justify-center mb-4">
                      <FileKey className="w-6 h-6" />
                    </div>
                    <CardTitle>อัปโหลดเอกสารทั่วไป</CardTitle>
                    <CardDescription>อัปโหลดไฟล์สแกนหนังสือมอบอำนาจ (PDF/JPG) เอกสารจะถูกส่งให้เจ้าหน้าที่ตรวจสอบด้วยมือ</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => { setEPoaStatus("manual"); }}>
                      เลือกไฟล์เพื่ออัปโหลด
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            ) : ePoaStatus === "success" ? (
              <Card className="border-positive-20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-positive-40">
                    <CheckCircle2 /> ดึงข้อมูล ePOA สำเร็จ (S-10-IDSP)
                  </CardTitle>
                  <CardDescription>ผลการตรวจสอบหนังสือมอบอำนาจอิเล็กทรอนิกส์</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-positive-95 rounded-lg border border-positive-80">
                    <Check className="text-positive-40" /> <span>1. หนังสือมอบอำนาจจาก IDSP ถูกต้อง</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-positive-95 rounded-lg border border-positive-80">
                    <Check className="text-positive-40" /> <span>2. ผู้รับมอบอำนาจตรงกับผู้ยื่นคำขอ ({user?.name})</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-positive-95 rounded-lg border border-positive-80">
                    <Check className="text-positive-40" /> <span>3. ผู้มอบอำนาจตรงกับกรรมการ ({selectedCompany?.directors[0]})</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-positive-95 rounded-lg border border-positive-80">
                    <Check className="text-positive-40" /> <span>4. ชำระอากรแสตมป์เรียบร้อยแล้ว</span>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button onClick={handleNext}>ดำเนินการต่อ</Button>
                </CardFooter>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>แนบไฟล์สำเร็จ</CardTitle>
                </CardHeader>
                <CardContent>
                  <TypographyP>poa_document.pdf (1.2 MB)</TypographyP>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button onClick={handleNext}>ดำเนินการต่อ</Button>
                </CardFooter>
              </Card>
            )}
          </div>
        )}

        {/* Step 11: Review & Submit */}
        {step === 11 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div>
              <TypographyHeader>ตรวจสอบข้อมูลก่อนยื่น (S-11)</TypographyHeader>
            </div>
            
            <Card>
              <CardHeader className="bg-neutral-98 border-b">
                <TypographyTitle>สรุปข้อมูลคำขอ</TypographyTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-3 gap-y-4 text-sm">
                  <div className="text-neutral-60">ประเภทใบอนุญาต:</div>
                  <div className="col-span-2 font-medium">{mockCategories.find(c => c.id === selectedCategory)?.name}</div>
                  
                  <div className="text-neutral-60">ผู้ยื่นคำขอ:</div>
                  <div className="col-span-2">
                    {user?.name} 
                    <Badge variant="outline" className="ml-2">{currentRole === "R1" ? "บุคคลธรรมดา" : currentRole === "R2" ? "กรรมการ" : "ผู้รับมอบอำนาจ"}</Badge>
                  </div>

                  {currentRole !== "R1" && (
                    <>
                      <div className="text-neutral-60">นิติบุคคล:</div>
                      <div className="col-span-2">{selectedCompany?.name} ({selectedCompany?.taxId})</div>
                    </>
                  )}

                  {currentRole === "R3" && (
                    <>
                      <div className="text-neutral-60">หลักฐานมอบอำนาจ:</div>
                      <div className="col-span-2 flex items-center gap-2">
                        {ePoaStatus === "success" ? (
                          <Badge variant="success">IDSP ePOA Verified</Badge>
                        ) : (
                          <Badge variant="secondary">Manual Upload</Badge>
                        )}
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 p-4 bg-neutral-96 rounded-lg flex gap-3">
                  <input type="checkbox" className="mt-1 accent-primary-30-base w-4 h-4" defaultChecked />
                  <TypographyP className="text-sm">ข้าพเจ้าขอรับรองว่าข้อมูลข้างต้นถูกต้อง และยินยอมให้หน่วยงานที่เกี่ยวข้องตรวจสอบข้อมูล</TypographyP>
                </div>
              </CardContent>
              <CardFooter className="justify-end gap-3 bg-neutral-98 border-t py-4">
                <Button variant="outline" onClick={goBack}>แก้ไขข้อมูล</Button>
                <Button onClick={handleNext}>ยืนยันการยื่นคำขอ</Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {/* Step 12: Success */}
        {step === 12 && (
          <div className="animate-in zoom-in-95 duration-500">
            <Card className="border-positive-40 border-t-[8px]">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-6">
                <div className="w-20 h-20 bg-positive-95 text-positive-40 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <TypographyHeader className="text-positive-40 mb-2">ยื่นคำขอเรียบร้อยแล้ว (S-12)</TypographyHeader>
                  <TypographyTitle className="text-xl font-mono bg-neutral-94 px-4 py-2 rounded-lg inline-block my-2">REF: APP-2026-999</TypographyTitle>
                  <TypographyP className="mt-4 max-w-md mx-auto">หน่วยงานจะตรวจสอบและแจ้งผลภายใน 15 วันทำการ ท่านสามารถติดตามสถานะได้จาก Dashboard</TypographyP>
                  {currentRole === "R3" && ePoaStatus === "manual" && (
                    <div className="mt-4 p-3 bg-warning-95 text-warning-40 text-sm rounded-lg flex items-start gap-2 max-w-md mx-auto text-left">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>เนื่องจากท่านแนบหนังสือมอบอำนาจแบบไฟล์ปกติ เจ้าหน้าที่จะต้องใช้เวลาตรวจสอบเอกสารเพิ่มเติม</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-4 pt-6">
                  <Button variant="outline" onClick={() => {
                    if (currentRole === "R1") navigate("/personal-dashboard");
                    else navigate("/business-dashboard");
                  }}>กลับหน้าหลัก</Button>
                  <Button onClick={() => {
                    // Go to details / history tab (mock behavior)
                    if (currentRole === "R1") navigate("/personal-dashboard");
                    else navigate("/business-dashboard");
                  }}>ดูสถานะคำขอ</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
