# Morpho. 
Turning schemas into full fledged APIs dynamically. 


### What morpho does? 
- Users define data models from a UI. 
- The backend persists those schema definitions.
- For each Schema definition Morpho:
    1. creates a Mongoose model dynamically (so data is stored in MongoDB),
    2. compiles a validator for that schema,
    3. generates standard REST CRUD routes automatically,
    4. applies validation and RBAC rules to those routes, 
    5. supports startup-time reload of all schemas so routes are restored after restart.

