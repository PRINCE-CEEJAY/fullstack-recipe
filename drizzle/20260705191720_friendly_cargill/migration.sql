CREATE TABLE "recipes" (
	"id" integer PRIMARY KEY,
	"name" text NOT NULL,
	"ingredients" text[] NOT NULL,
	"instructions" text[] NOT NULL,
	"prep_time_minutes" integer,
	"cook_time_minutes" integer,
	"servings" integer,
	"difficulty" text,
	"cuisine" text,
	"calories_per_serving" integer,
	"tags" text[],
	"user_id" integer,
	"image" text,
	"rating" numeric(3,1),
	"review_count" integer,
	"meal_type" text[]
);
