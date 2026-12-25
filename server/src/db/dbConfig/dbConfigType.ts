/** Database structure type. */
export namespace BdConfig {
	export type OnDeleteAction = 'Cascade' | 'Restrict' | 'NoAction' | 'SetNull'

	export type Root = Record<string, Table>

	export type Table = {
		dtoProps: Record<string, Field>
		dbFields: Record<string, Field>
		primaryKey?: string[]
		indexes?: ModelIndex[]
	}

	export type ModelIndex = {
		fields: string[]
		name?: string
		unique?: boolean
	}

	export type Field =
		| IndexField
		| UuidIndexField
		| StringField
		| DateStringField
		| DateTimeField
		| TimeStringField
		| BooleanField
		| JsonField
		| EmailField
		| NumberField
		| ArrayField
		| EnumField
		| CreatedAtField
		| UpdatedAtField
		| ManyToOneField
		| OneToManyField
		| ParentOneToOneField
		| ChildOneToOneField

	export type IndexField = {
		type: 'index'
		// Field description
		description?: string
		// Field example value
		example?: number
	}

	export type UuidIndexField = {
		type: 'uuidIndex'
	}

	export type StringField = {
		type: 'string'
		minLength?: number
		maxLength?: number
		match?: RegExp
		matchErrorMessage?: string

		// Default value
		default?: string | number | boolean
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type DateStringField = {
		type: 'dateString'

		// Default value
		default?: string
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type DateTimeField = {
		type: 'dateTime'

		// Default value
		default?: string
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type TimeStringField = {
		type: 'timeString'

		// Default value
		default?: string
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type BooleanField = {
		type: 'boolean'

		// Default value
		default?: string | number | boolean
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: boolean
	}

	export type JsonField = {
		type: 'json'
		required: boolean
		default?: string
		unique?: boolean
	}

	export type EmailField = {
		type: 'email'

		// Default value
		default?: string | number | boolean
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type NumberField = {
		type: 'number'
		min?: number
		max?: number

		// Default value
		default?: string | number | boolean
		// Is the field required?
		required: boolean
		// Is the field value must be unique?
		unique?: boolean
		// Field description
		description?: string
		// Field example value
		example?: number
	}

	export type ArrayField = {
		type: 'array'
		arrayItemType: 'string' | 'mongoId' | 'number'
		// Is the field required?
		required: boolean
		// Field description
		description?: string
		// Field example value
		example?: string[]
	}

	export type EnumField = {
		type: 'enum'
		enumName: string // Role
		variants: string[] // ['USER', 'MARKETER', 'MANAGER']
		default?: string
		// Is the field required?
		required: boolean
		// Field description
		description?: string
		// Field example value
		example?: string
	}

	export type CreatedAtField = {
		type: 'createdAt'
	}

	export type UpdatedAtField = {
		type: 'updatedAt'
	}

	export type ManyToOneField = {
		type: 'manyToOne'
		thisField: string // Name of the column of this table that refers to another table
		relationField?: string // Optional name of relation field in Prisma model
		foreignTable: string // Name of the table that this column refers to
		foreignField: string // Name of the column of foreign table that this column refers to
		foreignFieldType?: 'Int' | 'String' // Type of the foreign key column, defaults to 'Int'
		onDelete?: OnDeleteAction
		// Is the field required?
		required: boolean
		// Field description
		description?: string
		// Field example value
		example?: number
	}

	export type OneToManyField = {
		type: 'oneToMany'
	}

	export type ParentOneToOneField = {
		type: 'parentOneToOne'
		required: boolean
	}

	export type ChildOneToOneField = {
		type: 'childOneToOne'
		description?: string
		thisField: string // Name of the column of this table that refers to another table
		foreignTable: string // Name of the table that this column refers to
		foreignField: string // Name of the column of foreign table that this column refers to
		onDelete?: OnDeleteAction
		required: boolean
	}
}
