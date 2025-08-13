import { setSeederFactory } from 'typeorm-extension';
import { v4 as uuidv4 } from 'uuid';

import { HouseholdInfo } from '../../entity/household-Info.entity';
import { MemberInfo } from '../../entity/member-info.entity';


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

export default setSeederFactory(HouseholdInfo, (faker) => {
    const household = new HouseholdInfo();
    household.uuid = uuidv4();
    // household.hh_number = `HH-${faker.number.int({ min: 1000, max: 9999 })}`;
    household.hh_number = `HH-2CWRH`;
    household.merchant_user_id = 10;
    // household.user_id = 12;
    // household.user_id = faker.number.int({ min: 1, max: 1000 });
    household.updater_uuid = uuidv4();
    household.beneficiary_uuid = uuidv4();
    // household.merchant_user_id = faker.number.int({ min: 1, max: 500 });
    household.data_approval_status = faker.number.int({ min: 0, max: 1 });
    household.data_submit_status = faker.number.int({ min: 0, max: 1 });
    household.ui_created_at = faker.date.past().toISOString();
    household.ui_updated_at = faker.date.recent().toISOString();
    household.comment = faker.lorem.sentence();
    household.data_collection_date = faker.date.past().toISOString().split('T')[0];
    household.data_modification_date = faker.date.recent().toISOString().split('T')[0];
    household.data_verification_date = faker.date.recent().toISOString().split('T')[0];
    household.geo_province_id = faker.number.int({ min: 1, max: 10 });
    household.geo_district_id = faker.number.int({ min: 1, max: 50 });
    household.geo_ds_division_id = faker.number.int({ min: 1, max: 100 });
    household.geo_grama_id = faker.number.int({ min: 1, max: 200 });
    household.qr_code = faker.string.alphanumeric(12);
    household.definition = faker.lorem.words(3);
    household.more_than_one_family = faker.number.int({ min: 0, max: 1 });
    household.family_submitted_application = faker.number.int({ min: 0, max: 1 });
    household.family_data_collected = faker.number.int({ min: 0, max: 1 });
    household.family_members_count = faker.number.int({ min: 1, max: 10 });
    household.family_with_parents_info = faker.number.int({ min: 0, max: 1 });
    household.hh_serial_no = `HH-${faker.number.int({ min: 10000, max: 99999 })}`;
    household.samurdhi_beneficiary = faker.number.int({ min: 0, max: 1 });
    household.samurdhi_beneficiary_type = faker.number.int({ min: 1, max: 3 });
    household.samurdhi_benefit_value = faker.number.int({ min: 1000, max: 5000 });
    household.samurdhi_bank_account_no = faker.number.int({ min: 10000000, max: 99999999 });
    household.samurdhi_center_information = faker.number.int({ min: 1, max: 10 });
    // household.samurdhi_zone = faker.number.int({ min: 1, max: 5 });
    household.samurdhi_amount = faker.number.int({ min: 500, max: 5000 });
    household.have_land = faker.number.int({ min: 0, max: 1 });
    household.amount_of_land = `${faker.number.int({ min: 1, max: 50 })} acres`;
    household.total_cultivable_land = faker.number.float({ min: 0.5, max: 20, fractionDigits: 2 });
    household.crops_grown_land = faker.lorem.words(2);
    household.have_cultivable_paddy_land = faker.number.int({ min: 0, max: 1 });
    household.total_cultivable_paddy_land = faker.number.float({ min: 0.5, max: 10, fractionDigits: 2 });
    household.have_owns_vehicles = faker.number.int({ min: 0, max: 1 });
    household.vehicles_type = faker.vehicle.type();
    household.number_of_vehicles = faker.number.int({ min: 0, max: 5 }).toString();
    household.have_economic_machinery = faker.number.int({ min: 0, max: 1 });
    household.machinery_type = faker.lorem.word();
    household.quantity_of_machinery_type = faker.number.int({ min: 1, max: 5 }).toString();
    household.have_animal_husbandry_livestock = faker.number.int({ min: 0, max: 1 });
    household.animal_husbandry_livestock_type = faker.animal.type();
    household.animal_husbandry_type_number = faker.number.int({ min: 1, max: 20 }).toString();
    // household.family_monthly_expenses = faker.number.float({ min: 10000, max: 100000, fractionDigits: 2 });
    household.expenses_category = faker.lorem.word();
    // household.family_monthly_income = faker.number.float({ min: 12000, max: 200000, fractionDigits: 2 });
    household.income_category = faker.lorem.word();
    household.income_individual_by_category = faker.lorem.sentence();
    household.has_electricity = faker.number.int({ min: 0, max: 1 });
    household.electricity_unit = faker.number.float({ min: 100, max: 1000, fractionDigits: 2 });
    household.electricity_account_number = faker.string.numeric(10);
    // household.required_fuel_type = faker.number.int({ min: 1, max: 5 });
    // household.monthly_fuel_amount = faker.number.float({ min: 50, max: 500, fractionDigits: 2 });
    household.cooking_fuel_type = faker.lorem.word();
    // household.natural_disasters_affected = faker.number.int({ min: 0, max: 1 });
    household.lost_income_6_month = faker.number.int({ min: 0, max: 1 });
    // household.income_lost = faker.number.int({ min: 0, max: 1 });
    household.loss_of_livelihood = faker.number.int({ min: 0, max: 1 });
    household.loss_of_livelihood_type = faker.lorem.word();
    household.latitude = faker.location.latitude();
    household.longitude = faker.location.longitude();

    // Generating member info (One to many relationship with HouseholdInfo)
    const members = Array.from({ length: faker.datatype.number({ min: 2, max: 5 }) }).map(() => {
        const member = new MemberInfo();

        member.uuid = faker.datatype.uuid();
        member.hh_number = household.hh_number;
        member.merchant_user_id = household.merchant_user_id;
        member.updater_uuid = faker.datatype.uuid();
        member.beneficiary_uuid = faker.datatype.uuid();
        member.household_info_uuid = household.uuid;

        // Personal details
        member.full_name = faker.person.fullName();
        member.mobile_no = generateSriLankanPhoneNumber(faker);
        member.gender = faker.datatype.number({ min: 0, max: 1 }); // 0: Male, 1: Female
        member.dob = faker.date.past(50, new Date()).toISOString();
        member.address = faker.address.streetAddress();
        member.marital_status = faker.datatype.number({ min: 0, max: 3 });
        member.occupation = faker.datatype.number({ min: 0, max: 5 });

        // Educational background
        member.current_education = faker.datatype.number({ min: 0, max: 3 });
        member.higher_education = faker.datatype.number({ min: 0, max: 2 });
        member.vocational_education = faker.datatype.number({ min: 0, max: 3 });

        // Additional fields
        member.professional_level = faker.name.jobTitle();
        member.nature_of_job = faker.name.jobDescriptor();
        member.bank_account_number = faker.finance.account();
        member.bank_account_title = faker.person.fullName();
        member.received_walfare_assistance = faker.datatype.number({ min: 0, max: 1 });
        member.walfare_type = faker.random.word();

        // Medical and Disability info
        member.member_disability = faker.datatype.number({ min: 0, max: 1 });
        member.disability = faker.random.word();
        member.chronic_illness = faker.datatype.number({ min: 0, max: 1 });
        member.chronic_disease = faker.random.word();

        // Adding the member to the household's member info array
        return member;
    });

    household.member_info = members;

    return household;
});
