export interface IGeoProvince {
	id: number;
	shape: string;
	admin1_name_si: string;
	admin1_name_ta: string;
	admin1_pcode: string;
	admin0_name_en: string;
	admin0_name_si: string;
	admin0_name_ta: string;
	admin0_pcode: string;
	date: string;
	valid_on: string;
	valid_to: string | null;
	shape_length: number;
	shape_area: number;
	translate_code: string | null;
	is_active: number;
	is_deleted: number;
	updated_by: number | null;
	created_by: number | null;
	name: string;
}

export const geoProvinceSeedData: IGeoProvince[] = [
	{
		shape: "Polygon",
		admin1_name_si: "මධ්\u200dයම පළාත",
		admin1_name_ta: "மத்திய மாகாணம்",
		admin1_pcode: "LK2",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 4.818972,
		shape_area: 0.469347,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 1,
		name: "Central"
	},
	{
		shape: "Polygon",
		admin1_name_si: "නැගෙනහිර පළාත",
		admin1_name_ta: "கிழக்கு மாகாணம்",
		admin1_pcode: "LK5",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 13.671558,
		shape_area: 0.790824,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 2,
		name: "Eastern"
	},
	{
		shape: "Polygon",
		admin1_name_si: "උතුරු මැද පළාත",
		admin1_name_ta: "வட மத்திய மாகாணம்",
		admin1_pcode: "LK7",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 7.016294,
		shape_area: 0.877177,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 3,
		name: "North Central"
	},
	{
		shape: "Polygon",
		admin1_name_si: "වයඹ පළාත",
		admin1_name_ta: "வட மேல் மாகாணம்",
		admin1_pcode: "LK6",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 7.172716,
		shape_area: 0.661203,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 4,
		name: "North Western"
	},
	{
		shape: "Polygon",
		admin1_name_si: "උතුරු පළාත",
		admin1_name_ta: "வட மாகாணம்",
		admin1_pcode: "LK4",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 14.155636,
		shape_area: 0.743402,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 5,
		name: "Northern"
	},
	{
		shape: "Polygon",
		admin1_name_si: "සබරගමුව පළාත",
		admin1_name_ta: "சபரகமுவ மாகாணம்",
		admin1_pcode: "LK9",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 4.858673,
		shape_area: 0.404463,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 6,
		name: "Sabaragamuwa"
	},
	{
		shape: "Polygon",
		admin1_name_si: "දකුණු පළාත",
		admin1_name_ta: "தென் மாகாணம்",
		admin1_pcode: "LK3",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 5.708402,
		shape_area: 0.453073,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 7,
		name: "Southern"
	},
	{
		shape: "Polygon",
		admin1_name_si: "ඌව පළාත",
		admin1_name_ta: "ஊவா மாகாணம்",
		admin1_pcode: "LK8",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 5.573595,
		shape_area: 0.706068,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 8,
		name: "Uva"
	},
	{
		shape: "Polygon",
		admin1_name_si: "බස්නාහිර පළාත",
		admin1_name_ta: "மேல் மாகாணம்",
		admin1_pcode: "LK1",
		admin0_name_en: "Sri Lanka",
		admin0_name_si: "ශ්\u200dරී ලංකා",
		admin0_name_ta: "இலங்கை",
		admin0_pcode: "LK",
		date: "8/2/22",
		valid_on: "8/16/22",
		valid_to: null,
		shape_length: 3.800856,
		shape_area: 0.306908,
		translate_code: null,
		is_active: 1,
		is_deleted: 0,
		updated_by: null,
		created_by: null,
		id: 9,
		name: "Western"
	}
];
