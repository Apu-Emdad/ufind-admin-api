export enum SciQuestionTypes {
  TEXT = "text",
  INTEGER = "integer",
  SELECT_ONE = "select_one",
  SELECT_MULTIPLE = "select_multiple",
  SELECT_MULTIPLE_ARRAY = "select_multiple_array",
  CALCULATE = "calculate",
  REPEAT = "repeat",
  DATE = "date",
}

export enum WbbColumnTypes {
  TEXT = "text",
  LONG_TEXT = "long_text",
  DROPDOWN = "dropdown",
  NUMBERS = "numbers",
  STATUS = "status",
  DATE = "date",
  PHONE = "phone",
  EMAIL = "email",
  COUNTRY = "country,",
}

export type OptionMappingItem = {
  sciValue: string;
  wbbValue: string;
};

export type IntegrationMappingItem = {
  sci: {
    questionType: SciQuestionTypes;
    questionId: string;
    optionsListId?: string;
    repeatId?: string;
    labelIndex?: number;
    transformValueToIsBoolean?: boolean;
    splitRepeat?: boolean;
    repeatedlyMultiple?: boolean;
    repeatIndex?: number;
    prefixString?: string;
    dateslice?: boolean;
  };
  wbb?: {
    columnType: WbbColumnTypes;
    columnId: string;
  };
  optionMapping?: OptionMappingItem[];
};

export type SciSubmissionEndpointResponse = {
  count: 1;
  next: null;
  previous: null;
  results: Record<string, any>[];
};

export type SciFormDataStructureResponse = {
  content: {
    choices: { list_name: string; name: string; label: string[] }[];
  };
};

export type NewlyCreatedItemInfo = {
  sciSubmissionId: string;
  wbbItemId: string;
  wbbItemName: string;
  columnValues: string;
};

export type CreationErrorInfo = {
  sciSubmissionId?: string;
  columnValues?: string;
  unexpectedError?: string;
  catchKey?: string;
};

export type AlreadyExistingRowInWbbInfo = { sciSubmissionId: string };

export type WbbResponseItem = { id: string; name: string } | null;
