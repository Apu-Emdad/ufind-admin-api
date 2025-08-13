import { setSeederFactory } from 'typeorm-extension';
import { User } from 'src/entity/user.entity';
// import { GeneralInfo } from 'src/entity/general-info.entity';
// import { Asset } from 'src/entity/asset.entity';
// import { Medical } from 'src/entity/medical.entity';
// import { Income } from 'src/entity/income.entity';


function generateSriLankanPhoneNumber(faker): string {
    // Sri Lankan phone numbers start with +94 followed by 9 digits
    const phonePrefix = '+94';
    const phoneNumber = faker.phone.number('#########'); // Generates 9 digits
    return `${phonePrefix}${phoneNumber}`;
}

function generateSriLankanNicNumber(faker): string {
    const nicNumberOldFormat = `${faker.datatype.number({ min: 100000000, max: 999999999 })}V`;
    const nicNumberNewFormat = faker.datatype.number({ min: 100000000000, max: 999999999999 }).toString();
    return faker.datatype.boolean() ? nicNumberOldFormat : nicNumberNewFormat;

}

function generateHouseholdNumber(faker): string {
    return `HH-${faker.random.alphaNumeric(5).toUpperCase()}`;
}

export default setSeederFactory(User, (faker) => {
    const user = new User();

    const sexFlag = faker.number.int(1);
    const sex: 'male' | 'female' = sexFlag ? 'male' : 'female';

    user.first_name = faker.person.firstName(sex);
    user.last_name = faker.person.lastName(sex);
    // user.username = faker.internet.userName();
    // user.email = faker.internet.email();
    user.password = faker.internet.password();

    user.username = generateSriLankanPhoneNumber(faker);;
    user.first_name = faker.person.firstName();
    user.last_name = faker.person.lastName();
    user.beneficiary_name = faker.person.firstName();
    user.nic_number = generateSriLankanNicNumber(faker);
    // user.email = faker.internet.email();
    user.password = faker.internet.password();
    user.image_url = faker.image.avatar();
    user.code = faker.random.alphaNumeric(6);
    user.is_active = true;
    user.verification_status = 0;
    user.is_deleted = false;

    // const geo_province_id = 1;
    // const geo_district_id = 1;
    // const geo_ds_division_id = 1;
    // const geo_grama_id = 1;


    // const generalInfo = new GeneralInfo();
    // generalInfo.uuid = faker.datatype.uuid();
    // // generalInfo.geo_province_id = faker.datatype.number();
    // // generalInfo.geo_district_id = faker.datatype.number();
    // // generalInfo.geo_ds_division_id = faker.datatype.number();
    // // generalInfo.geo_grama_id = faker.datatype.number();
    // generalInfo.geo_province_id = geo_province_id;
    // generalInfo.geo_district_id = geo_district_id;
    // generalInfo.geo_ds_division_id = geo_ds_division_id;
    // generalInfo.geo_grama_id = geo_grama_id;
    // generalInfo.hh_number = generateHouseholdNumber(faker);
    // generalInfo.hh_head_name = faker.person.firstName();
    // generalInfo.is_hh_head = faker.datatype.number({ min: 0, max: 1 });
    // generalInfo.hh_head_gender = sex;
    // generalInfo.hh_head_nic_number = user.nic_number;
    // generalInfo.beneficiary_name = user.beneficiary_name;
    // generalInfo.contact_number = user.username;
    // generalInfo.family_role = faker.random.word();
    // generalInfo.beneficiary_gender = sex;
    // generalInfo.beneficiary_id = faker.datatype.number();
    // generalInfo.beneficiary_nic_number = faker.datatype.number();
    // generalInfo.beneficiary_nic_file_front = faker.system.fileName();
    // generalInfo.beneficiary_nic_url_front = faker.internet.url();
    // generalInfo.beneficiary_nic_file_back = faker.system.fileName();
    // generalInfo.beneficiary_nic_url_back = faker.internet.url();
    // generalInfo.beneficiary_other_id = faker.datatype.number();
    // generalInfo.disabilities_for_hh_breadwinners = faker.random.word();
    // generalInfo.disabilities_for_breadwinners = faker.random.word();
    // generalInfo.disabilities_for_hh = faker.random.word();
    // generalInfo.female_adult_member = faker.datatype.number();
    // generalInfo.male_adult_member = faker.datatype.number();
    // generalInfo.infant = faker.datatype.number();
    // generalInfo.toddler = faker.datatype.number();
    // generalInfo.female_elderly_member = faker.datatype.number();
    // generalInfo.male_elderly_member = faker.datatype.number();
    // generalInfo.school_age_childern_girls = faker.datatype.number();
    // generalInfo.school_age_childern_boys = faker.datatype.number();
    // generalInfo.edu_status_hh_member = faker.random.word();
    // generalInfo.ssn_beneficiariy = faker.random.word();
    // generalInfo.samurdhi = faker.random.word();
    // generalInfo.energy_used_for_cooking = faker.random.word();
    // generalInfo.follow_strategies_to_cover_household_expenditure = faker.random.word();
    // generalInfo.sold_hh_assets = faker.random.word();
    // generalInfo.food = faker.datatype.number();
    // generalInfo.non_food = faker.datatype.number();
    // generalInfo.shelter = faker.datatype.number();
    // generalInfo.water = faker.datatype.number();
    // generalInfo.health = faker.datatype.number();
    // generalInfo.other_needs = faker.datatype.number();
    // generalInfo.less_expensive_foods = faker.datatype.number();
    // generalInfo.borrow_food = faker.datatype.number();
    // generalInfo.limit_portion_size = faker.datatype.number();
    // generalInfo.restrict_consumption_by_adults = faker.datatype.number();
    // generalInfo.reduce_meals = faker.datatype.number();
    // generalInfo.reduce_csi_score = faker.datatype.number();
    // generalInfo.current_source_of_food = faker.random.word();
    // generalInfo.dob = faker.date.past();
    // generalInfo.address = faker.address.streetAddress();
    // generalInfo.image_url = faker.image.avatar();
    // generalInfo.data_approval_status = faker.datatype.number({ min: 0, max: 1 });
    // generalInfo.data_submit_status = faker.datatype.number({ min: 0, max: 1 });

    // const asset = new Asset();
    // asset.uuid = faker.datatype.uuid();
    // asset.livestock_no_of_cows = faker.datatype.number({ min: 0, max: 10 });
    // asset.livestock_goats = faker.datatype.number({ min: 0, max: 10 });
    // asset.livestock_swine = faker.datatype.number({ min: 0, max: 10 });
    // asset.livestock_poultry = faker.datatype.number({ min: 0, max: 10 });
    // asset.livestock_bees = faker.datatype.number({ min: 0, max: 10 });
    // asset.livestock_other_animals = faker.datatype.number({ min: 0, max: 10 });
    // asset.access_to_land = faker.datatype.number({ min: 0, max: 1 });
    // asset.farm_activities = faker.random.words(3);
    // asset.agriculture_yields_usage = faker.random.words(3);
    // asset.debit_from_family_members = faker.random.words(3);
    // asset.housing = faker.datatype.number({ min: 0, max: 1 });
    // asset.housing_space = faker.random.words(3);
    // asset.wash_facilities = faker.datatype.number({ min: 0, max: 1 });
    // asset.drinking_water = faker.random.words(3);
    // asset.sanitation = faker.random.words(3);
    // asset.household_assets = faker.datatype.number({ min: 0, max: 1 });
    // asset.world_bank_list = faker.random.words(3);
    // asset.livelihood_assets = faker.datatype.number({ min: 0, max: 1 });
    // asset.agriculture_equipments = faker.random.words(3);
    // asset.educational_assets = faker.datatype.number({ min: 0, max: 1 });
    // asset.select_educational_assets = faker.random.words(3);

    // const medical = new Medical();
    // medical.uuid = faker.datatype.uuid();
    // medical.child_behavior_changes = faker.lorem.sentence();
    // medical.response_behavior_changes = faker.lorem.sentence();
    // medical.vulnerable_group = faker.lorem.word();
    // medical.needed_health_assistance = faker.datatype.number({ min: 0, max: 1 });
    // medical.able_to_receive_healthcare = faker.datatype.number({ min: 0, max: 1 });
    // medical.reasons_for_no_access = faker.lorem.sentence();
    // medical.accessed_healthcare_facilities = faker.lorem.sentence();
    // medical.drinking_cooking = faker.datatype.number({ min: 0, max: 1 });
    // medical.washing_bathing = faker.datatype.number({ min: 0, max: 1 });
    // medical.hygiene_needs = faker.datatype.number({ min: 0, max: 1 });
    // medical.agriculture = faker.datatype.number({ min: 0, max: 1 });
    // medical.purchase_water = faker.datatype.number({ min: 0, max: 1 });
    // medical.distress_condition = faker.lorem.sentence();
    // medical.difficulty_seeing = faker.lorem.sentence();
    // medical.difficulty_hearing = faker.lorem.sentence();
    // medical.difficulty_walking = faker.lorem.sentence();
    // medical.difficulty_remembering = faker.lorem.sentence();
    // medical.difficulty_self_care = faker.lorem.sentence();
    // medical.difficulty_communicating = faker.lorem.sentence();
    // medical.cancer = faker.lorem.sentence();
    // medical.ckdu_related_illness = faker.lorem.sentence();
    // medical.heart_disease = faker.lorem.sentence();
    // medical.high_blood_pressure = faker.lorem.sentence();


    // const income = new Income();
    // income.uuid = faker.datatype.uuid();
    // income.eating_habits_changed = faker.lorem.sentence();
    // income.education_impact = faker.lorem.sentence();
    // income.child_care_impact = faker.lorem.sentence();
    // income.banking_status = faker.lorem.word();
    // income.preferred_cash_assistance_method = faker.lorem.word();
    // income.bank_type = faker.lorem.word();
    // income.top_needs = faker.lorem.sentence();
    // income.item_availability = faker.lorem.sentence();
    // income.cash_assistance_risk = faker.datatype.number({ min: 0, max: 1 });
    // income.news_update_method = faker.lorem.sentence();
    // income.challenges_receiving_emergency_updates = faker.lorem.sentence();
    // income.has_mobile_phone = faker.lorem.word();
    // income.government_schemes = faker.lorem.sentence();
    // income.debit_from_abroad = faker.lorem.sentence();
    // income.debit_from_family_members = faker.lorem.sentence();


    // user.general_info = generalInfo;
    // user.asset = asset;
    // user.medical = medical;
    // user.income = income;


    // console.log("user", user);

    return user;
});
