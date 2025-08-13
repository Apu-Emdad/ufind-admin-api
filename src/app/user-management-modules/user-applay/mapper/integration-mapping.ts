import { IntegrationMappingItem, SciQuestionTypes, WbbColumnTypes } from "./types";

export const integrationMapping: IntegrationMappingItem[] = [
  {
    sci: {
      questionType: SciQuestionTypes.TEXT,
      questionId: "title",
    },
    wbb: {
      columnType: WbbColumnTypes.TEXT,
      columnId: "full_name",
    },
  },
  {
    sci: {
      questionType: SciQuestionTypes.SELECT_ONE,
      questionId: "status"
    },
    wbb: {
      columnType: WbbColumnTypes.STATUS,
      columnId: "status14__1",
    },
    optionMapping: [
      { sciValue: "1", wbbValue: "IDP" },
      { sciValue: "2", wbbValue: "Local resident" },
      { sciValue: "3", wbbValue: "Returnee" },
    ],
  },
  {
    sci: {
      questionType: SciQuestionTypes.SELECT_ONE,
      questionId: "gender",
      // transformValueToIsBoolean: true
    },
    wbb: {
      columnType: WbbColumnTypes.STATUS,
      columnId: "gender",
    },
    optionMapping: [
      { sciValue: "1", wbbValue: "Yes" },
      { sciValue: "2", wbbValue: "No" },
    ],
  },
  {
    sci: {
      questionType: SciQuestionTypes.SELECT_MULTIPLE,
      questionId: "dropdown_mkm0pedr",
    },
    wbb: {
      columnType: WbbColumnTypes.DROPDOWN,
      columnId: "dropdown_mkm0pedr2",
    },
    optionMapping: [
      { sciValue: "one_payment", wbbValue: "One payment" },
      { sciValue: "two_payments", wbbValue: "Two payments" },
      { sciValue: "three_payments", wbbValue: "Three payments" },
    ],
  },
  {
    sci: {
      questionType: SciQuestionTypes.SELECT_MULTIPLE_ARRAY,
      questionId: "monthly_fuel_amount",
    },
    wbb: {
      columnType: WbbColumnTypes.DROPDOWN,
      columnId: "dropdown_mkm0pedr_array",
    },
    optionMapping: [
      { sciValue: "1", wbbValue: "Firewook" },
      { sciValue: "2", wbbValue: "Kerosene oil" },
      { sciValue: "3", wbbValue: "Gas" },
      { sciValue: "4", wbbValue: "Electrucutt" },
      { sciValue: "5", wbbValue: "Other" },
    ],
  },
];