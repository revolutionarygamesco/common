# Revolutionary Games Common Library
![Latest Release](https://img.shields.io/github/v/release/revolutionarygamesco/common?label=Latest+release&style=for-the-badge)
![Test Status](https://img.shields.io/github/actions/workflow/status/revolutionarygamesco/common/test.yml?label=Test+status&style=for-the-badge)
![License](https://img.shields.io/github/license/revolutionarygamesco/common?style=for-the-badge)

A library of methods that we tend to use in all (or at least most) of our projects.

## Getting Started

To install the Revolutionary Games Common Library in your project, run:

```console
npm install @revolutionarygamesco/common --save
```

You can then add methods from the library and call them like this:

```typescript
import { isString } from '@revolutionarygamesco/common'

const x = 'Hello, world!'
if (isString(x)) console.log(x)
```

## Constants

* [Alphanumeric characters](https://github.com/revolutionarygamesco/common/wiki/Alphanumeric)
* [Time](https://github.com/revolutionarygamesco/common/wiki/Time)

## Methods

### Type guards

* [isBoolean](https://github.com/revolutionarygamesco/common/wiki/isBoolean)
* [isOptionalBoolean](https://github.com/revolutionarygamesco/common/wiki/isOptionalBoolean)
* [isBooleanArray](https://github.com/revolutionarygamesco/common/wiki/isBooleanArray)
* [isNumber](https://github.com/revolutionarygamesco/common/wiki/isNumber)
* [isOptionalNumber](https://github.com/revolutionarygamesco/common/wiki/isOptionalNumber)
* [isNumberArray](https://github.com/revolutionarygamesco/common/wiki/isNumberArray)
* [isDate](https://github.com/revolutionarygamesco/common/wiki/isDate)
* [isOptionalDate](https://github.com/revolutionarygamesco/common/wiki/isOptionalDate)
* [isDateArray](https://github.com/revolutionarygamesco/common/wiki/isDateArray)
* [isString](https://github.com/revolutionarygamesco/common/wiki/isString)
* [isOptionalString](https://github.com/revolutionarygamesco/common/wiki/isOptionalString)
* [isStringArray](https://github.com/revolutionarygamesco/common/wiki/isStringArray)
* [isObject](https://github.com/revolutionarygamesco/common/wiki/isObject)
* [isOptionalObject](https://github.com/revolutionarygamesco/common/wiki/isOptionalObject)
* [makeArrayGuard](https://github.com/revolutionarygamesco/common/wiki/makeArrayGuard)
* [makeRecordGuard](https://github.com/revolutionarygamesco/common/wiki/makeRecordGuard)
* [makeOptionalGuard](https://github.com/revolutionarygamesco/common/wiki/makeOptionalGuard)
* [makeObjectGuard](https://github.com/revolutionarygamesco/common/wiki/makeObjectGuard)
* [makePartialGuard](https://github.com/revolutionarygamesco/common/wiki/makePartialGuard)
* [makeStringUnionGuard](https://github.com/revolutionarygamesco/common/wiki/makeStringUnionGuard)
* [makeTupleGuard](https://github.com/revolutionarygamesco/common/wiki/makeTupleGuard)

### Object property inspection methods

* [getAllPartials](https://github.com/revolutionarygamesco/common/wiki/getAllPartials)
* [hasAll](https://github.com/revolutionarygamesco/common/wiki/hasAll)
* [hasOnly](https://github.com/revolutionarygamesco/common/wiki/hasOnly)
* [hasExactly](https://github.com/revolutionarygamesco/common/wiki/hasExactly)

### Number methods

* [clamp](https://github.com/revolutionarygamesco/common/wiki/clamp)
* [degreesToRadians](https://github.com/revolutionarygamesco/common/wiki/degreesToRadians)
* [isWithinRange](https://github.com/revolutionarygamesco/common/wiki/isWithinRange)
* [parseFloatOr](https://github.com/revolutionarygamesco/common/wiki/parseFloatOr)
* [parseIntOr](https://github.com/revolutionarygamesco/common/wiki/parseIntOr)
* [radiansToDegrees](https://github.com/revolutionarygamesco/common/wiki/radiansToDegrees)

### Randomizers

* [chance](https://github.com/revolutionarygamesco/common/wiki/chance)
* [generateRandomString](https://github.com/revolutionarygamesco/common/wiki/generateRandomString)
* [selectRandomBetween](https://github.com/revolutionarygamesco/common/wiki/selectRandomBetween)
* [selectRandomElement](https://github.com/revolutionarygamesco/common/wiki/selectRandomElement)
* [selectRandomBand](https://github.com/revolutionarygamesco/common/wiki/selectRandomBand)
* [shuffleArray](https://github.com/revolutionarygamesco/common/wiki/shuffleArray)
* [selectRandomVariation](https://github.com/revolutionarygamesco/common/wiki/selectRandomVariation)

### String methods

* [capitalize](https://github.com/revolutionarygamesco/common/wiki/capitalize)
* [decapitalize](https://github.com/revolutionarygamesco/common/wiki/decapitalize)
* [escapeJSONPointer](https://github.com/revolutionarygamesco/common/wiki/escapeJSONPointer)
* [interpolate](https://github.com/revolutionarygamesco/common/wiki/interpolate)
* [makeOxfordList](https://github.com/revolutionarygamesco/common/wiki/makeOxfordList)
* [splitCamel](https://github.com/revolutionarygamesco/common/wiki/splitCamel)
* [splitKebab](https://github.com/revolutionarygamesco/common/wiki/splitKebab)
* [splitSnake](https://github.com/revolutionarygamesco/common/wiki/splitSnake)
* [camelize](https://github.com/revolutionarygamesco/common/wiki/camelize)
* [camelizeKebab](https://github.com/revolutionarygamesco/common/wiki/camelizeKebab)
* [camelizeSnake](https://github.com/revolutionarygamesco/common/wiki/camelizeSnake)
* [kebabize](https://github.com/revolutionarygamesco/common/wiki/kebabize)
* [kebabizeCamel](https://github.com/revolutionarygamesco/common/wiki/kebabizeCamel)
* [kebabizeSnake](https://github.com/revolutionarygamesco/common/wiki/kebabizeSnake)
* [snakify](https://github.com/revolutionarygamesco/common/wiki/snakify)
* [snakifyCamel](https://github.com/revolutionarygamesco/common/wiki/snakifyCamel)
* [snakifyKebab](https://github.com/revolutionarygamesco/common/wiki/snakifyKebab)
* [unescapeJSONPointer](https://github.com/revolutionarygamesco/common/wiki/unescapeJSONPointer)

### Time
* [intervalToMs](https://github.com/revolutionarygamesco/common/wiki/intervalToMs)

### URLs
- [addParams](https://github.com/revolutionarygamesco/common/wiki/addParams)
- [removeParams](https://github.com/revolutionarygamesco/common/wiki/removeParams)

### Testing methods

* [getPrimitivesExcept](https://github.com/revolutionarygamesco/common/wiki/getPrimitivesExcept)
* [loadYaml](https://github.com/revolutionarygamesco/common/wiki/loadYaml)

### Other methods

* [isWithinBounds](https://github.com/revolutionarygamesco/common/wiki/isWithinBounds)
* [dedupe](https://github.com/revolutionarygamesco/common/wiki/dedupe)
* [getObjectRecord](https://github.com/revolutionarygamesco/common/wiki/getObjectRecord)
* [getNestedValue](https://github.com/revolutionarygamesco/common/wiki/getNestedValue)
* [isUUID](https://github.com/revolutionarygamesco/common/wiki/isUUID)
* [loadYaml](https://github.com/revolutionarygamesco/common/wiki/loadYaml)
* [makeEnum](https://github.com/revolutionarygamesco/common/wiki/makeEnum)
* [retryUntil](https://github.com/revolutionarygamesco/common/wiki/retryUntil)
* [trimmedSplit](https://github.com/revolutionarygamesco/common/wiki/trimmedSplit)
