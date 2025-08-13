import { UserRequestDTO } from "../dto/user-request.dto";

import { User } from "../../../../entity/user.entity";
import { IntegrationMappingItem, SciQuestionTypes } from "./types";
import { of } from "rxjs";

/**
 * A User mapper object.
 */
export class UserWbbMapper {
  static fromDTOtoEntity(entityDTO: UserRequestDTO): User {
    if (!entityDTO) {
      return;
    }
    const entity = new User();
    const fields = Object.getOwnPropertyNames(entityDTO);
    fields.forEach(field => {
      entity[field] = entityDTO[field];
    });
    return entity;
  }

  static fromEntityToDTO(entity: User): UserRequestDTO {
    if (!entity) {
      return;
    }
    const entityDTO = new UserRequestDTO();

    const fields = Object.getOwnPropertyNames(entity);

    fields.forEach(field => {
      entityDTO[field] = entity[field];
    });

    return entityDTO;
  }

  static fromSCItoWdb(entityDTO: any, integrationMapping: IntegrationMappingItem[]): any {
    if (!entityDTO) {
      return;
    }

    const wbbMutationColumnValuesArgument: Record<string, any> = {};

    for (const mappingItem of integrationMapping) {
      let wbbValue = entityDTO?.[mappingItem.sci.questionId] ?? null;

      if (mappingItem.optionMapping && wbbValue !== null) {
        const optionMappingItem = mappingItem.optionMapping.find(
          option => option.sciValue === wbbValue
        );
        if (optionMappingItem) {
          wbbValue = optionMappingItem.wbbValue;
        }
      }

      switch (mappingItem.sci.questionType) {
        case SciQuestionTypes.INTEGER:
          wbbValue = Number(wbbValue) || 0;
          break;
        case SciQuestionTypes.DATE:
          if (typeof wbbValue === "string") {
            wbbValue = wbbValue.slice(0, 10);
          }
          break;
        case SciQuestionTypes.SELECT_ONE:
          if (mappingItem.sci.transformValueToIsBoolean) {
            wbbValue = wbbValue === "Yes";
          }
          break;
        case SciQuestionTypes.SELECT_MULTIPLE:
          if (typeof wbbValue === "string") {
            const wbbArray = wbbValue.split(",");
            wbbValue = mappingItem.optionMapping
              .filter((r: any) => wbbArray.includes(r.sciValue))
              .map((r: any) => r.wbbValue)
              .join(",");
          }
          break;
        case SciQuestionTypes.SELECT_MULTIPLE_ARRAY:

          // first out put
          // if (Array.isArray(wbbValue)) {
          //   for (const fuelObj of wbbValue) {
          //     const [sciKey, sciVal] = Object.entries(fuelObj)[0];
          //     const matchedOption = mappingItem.optionMapping.find(
          //       opt => opt.sciValue === sciKey
          //     );
          //     if (matchedOption) {
          //       wbbMutationColumnValuesArgument[matchedOption.wbbValue] = sciVal;
          //     }
          //   }
          // }
          if (Array.isArray(wbbValue)) {
            const transformedArray = [];
            for (const fuelObj of wbbValue) {
              const [sciKey, sciVal] = Object.entries(fuelObj)[0];
              const matchedOption = mappingItem.optionMapping.find(
                opt => opt.sciValue === sciKey
              );
              if (matchedOption) {
                transformedArray.push({ [matchedOption.wbbValue]: sciVal });
              }
            }
            wbbValue = transformedArray;
            wbbMutationColumnValuesArgument[mappingItem.wbb.columnId] = wbbValue;
          }
          break;
        case SciQuestionTypes.TEXT:
        case SciQuestionTypes.CALCULATE:
        case SciQuestionTypes.REPEAT:
        default:
          break;
      }

      if (mappingItem.sci.prefixString && wbbValue !== null) {
        wbbValue = `${mappingItem.sci.prefixString}${wbbValue}`;
      }

      if (mappingItem.sci.splitRepeat && typeof wbbValue === "string") {
        const splitValue = wbbValue.split(" ");
        wbbMutationColumnValuesArgument[`${mappingItem.wbb.columnId}_1`] = splitValue[0] || "";
        wbbMutationColumnValuesArgument[`${mappingItem.wbb.columnId}_2`] = splitValue[1] || "";
      } else {
        if (mappingItem.sci.questionType !== SciQuestionTypes.SELECT_MULTIPLE_ARRAY) {
          wbbMutationColumnValuesArgument[mappingItem.wbb.columnId] = wbbValue;
        }

      }
    }

    return wbbMutationColumnValuesArgument;
  }

}
