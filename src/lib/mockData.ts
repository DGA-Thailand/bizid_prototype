export interface User {
  id: string;
  name: string;
  idCard: string;
  ial: string;
}

export const mockUser: User = {
  id: "u-1",
  name: "นาย สมชาย รักชาติ",
  idCard: "1-1234-56789-01-2",
  ial: "IAL 2.3",
};

export interface Company {
  taxId: string;
  name: string;
  type: string;
  status: string;
  address: string;
  directors: string[];
}

export const mockCompanies: Record<string, Company> = {
  "0105560000000": {
    taxId: "0105560000000",
    name: "บริษัท รักไทยพัฒนา จำกัด",
    type: "บริษัทจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110",
    directors: ["นาย สมชาย รักชาติ", "นางสาว เยาวพา ใจดี"],
  },
  "0105561111111": {
    taxId: "0105561111111",
    name: "บริษัท สยามนวัตกรรม จำกัด",
    type: "บริษัทจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "456 ถนนพญาไท แขวงวังใหม่ เขตปทุมวัน กรุงเทพมหานคร 10330",
    directors: ["นาย สมชาย รักชาติ"],
  },
  "0105562222222": {
    taxId: "0105562222222",
    name: "บริษัท เทควิชั่น กรุ๊ป จำกัด",
    type: "บริษัทจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "789 ถนนรัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400",
    directors: ["นาย เอกรัตน์ ยอดเยี่ยม", "นาง ศรีสุดา พาณิชย์"], // User is NOT a director here
  },
  "0105563333333": {
    taxId: "0105563333333",
    name: "บริษัท โกลบอลเทรดดิ้ง (ประเทศไทย) จำกัด",
    type: "บริษัทจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "123 ถนนวิทยุ แขวงลุมพินี เขตปทุมวัน กรุงเทพมหานคร",
    directors: ["นาย สมชาย รักชาติ", "นาง สมศรี รักชาติ"],
  },
  "0105564444444": {
    taxId: "0105564444444",
    name: "บริษัท เดโม อินดัสทรี จำกัด",
    type: "บริษัทจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "456 ถนนสีลม แขวงสุริยวงศ์ เขตบางรัก กรุงเทพมหานคร",
    directors: ["นาย ทดสอบ ระบบ"],
  },
  "0105565555555": {
    taxId: "0105565555555",
    name: "บริษัท ไทยเอ็กซ์พอร์ต จำกัด (มหาชน)",
    type: "บริษัทมหาชนจำกัด",
    status: "ยังดำเนินกิจการอยู่",
    address: "999 ถนนพระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร",
    directors: ["นาย ประธาน บริหาร"],
  }
};

export interface LicenseCategory {
  id: string;
  name: string;
  agency: string;
}

export const mockCategories: LicenseCategory[] = [
  { id: "lic-1", name: "ใบอนุญาตประกอบกิจการอาหาร", agency: "กรมอนามัย" },
  { id: "lic-2", name: "ใบอนุญาตประกอบกิจการโทรคมนาคม (แบบที่ 1)", agency: "กสทช." },
  { id: "lic-3", name: "ใบอนุญาตประกอบการขนส่งไม่ประจำทาง", agency: "กรมการขนส่งทางบก" },
  { id: "lic-4", name: "หนังสือรับรองมาตรฐาน ISO 9001", agency: "สถาบันรับรองมาตรฐานไอเอสโอ" },
];

export interface Application {
  id: string;
  companyId: string;
  applicantRole: "R1" | "R2" | "R3";
  applicantName: string;
  licenseName: string;
  status: "รอตรวจสอบ" | "อนุมัติแล้ว" | "ขอเอกสารเพิ่ม";
  date: string;
  poaType?: string;
}

export const mockApplications: Application[] = [
  // R1: Personal
  {
    id: "APP-2026-001",
    companyId: "",
    applicantRole: "R1",
    applicantName: "นาย สมชาย รักชาติ",
    licenseName: "ใบอนุญาตขายสุรา (บุคคลธรรมดา)",
    status: "รอตรวจสอบ",
    date: "2026-05-04",
  },
  // R2: Director (Approved)
  {
    id: "APP-2025-102",
    companyId: "0105560000000",
    applicantRole: "R2",
    applicantName: "นาย สมชาย รักชาติ",
    licenseName: "ใบอนุญาตประกอบกิจการอาหาร",
    status: "อนุมัติแล้ว",
    date: "2025-08-15",
  },
  {
    id: "APP-2025-304",
    companyId: "0105560000000",
    applicantRole: "R2",
    applicantName: "นางสาว เยาวพา ใจดี",
    licenseName: "ใบอนุญาตประกอบการค้าของเก่า",
    status: "อนุมัติแล้ว",
    date: "2025-11-20",
  },
  // R2: Director (Pending)
  {
    id: "APP-2026-042",
    companyId: "0105560000000",
    applicantRole: "R2",
    applicantName: "นาย สมชาย รักชาติ",
    licenseName: "ใบอนุญาตประกอบกิจการโทรคมนาคม (แบบที่ 1)",
    status: "รอตรวจสอบ",
    date: "2026-05-05",
  },
  // R3: Proxy (Pending)
  {
    id: "APP-2026-055",
    companyId: "0105562222222",
    applicantRole: "R3",
    applicantName: "นาย สมชาย รักชาติ",
    licenseName: "ใบอนุญาตประกอบการขนส่งไม่ประจำทาง",
    status: "รอตรวจสอบ",
    date: "2026-05-01",
    poaType: "IDSP ePOA"
  }
];
