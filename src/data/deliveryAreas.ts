export interface DeliveryArea {
  id: string;
  nameEn: string;
  nameAr: string;
  type: "city" | "village";
  fee: number;
}

export const SAMANOUD_AREAS: DeliveryArea[] = [
  { id: "samanoud-city", nameEn: "Samannoud City", nameAr: "مدينة سمنود", type: "city", fee: 20 },
  { id: "meet-assaas", nameEn: "Meet Assaas", nameAr: "قرية ميت عساس", type: "village", fee: 30 },
  { id: "mahalla-khalaf", nameEn: "Mahalla Khalaf", nameAr: "قرية محلة خلف", type: "village", fee: 30 },
  { id: "bahbeet-hegara", nameEn: "Bahbeet El Hegara", nameAr: "قرية بهبيت الحجارة", type: "village", fee: 30 },
  { id: "al-rahebeen", nameEn: "Al Rahebeen", nameAr: "قرية الراهبين", type: "village", fee: 30 },
  { id: "banna-abu-seer", nameEn: "Banna Abu Seer", nameAr: "قرية بنا أبو صير", type: "village", fee: 30 },
  { id: "abu-seer", nameEn: "Abu Seer", nameAr: "قرية أبو صير", type: "village", fee: 30 },
  { id: "kafr-hassan", nameEn: "Kafr Hassan", nameAr: "قرية كفر حسان", type: "village", fee: 30 },
  { id: "kafr-sarem", nameEn: "Kafr El Sarem", nameAr: "قرية كفر الصارم", type: "village", fee: 30 },
  { id: "tlaima", nameEn: "Tlaima", nameAr: "قرية طليمة", type: "village", fee: 30 },
  { id: "meet-habeeb", nameEn: "Meet Habeeb", nameAr: "قرية ميت حبيب", type: "village", fee: 30 },
  { id: "meet-badr-halawa", nameEn: "Meet Badr Halawa", nameAr: "قرية ميت بدر حلاوة", type: "village", fee: 30 },
  { id: "al-azizia", nameEn: "Al Azizia", nameAr: "قرية العزيزية", type: "village", fee: 30 },
  { id: "kafr-soabaneya", nameEn: "Kafr El Thoabaneya", nameAr: "قرية كفر الثعبانية", type: "village", fee: 30 },
  { id: "manshyat-badawi", nameEn: "Manshyat El Badawi", nameAr: "قرية منشأة البدوي", type: "village", fee: 30 },
];
