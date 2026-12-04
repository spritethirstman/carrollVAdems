# Method	Example	Result
# .strip()	text.strip()	"Barry Moore (R)"
# .lower()	text.lower()	"  barry moore (r)  "
# .upper()	text.upper()	"  BARRY MOORE (R)  "
# .replace()	text.replace("(R)", "")	"  Barry Moore   "
# .split()	text.split()	["Barry", "Moore", "(R)"]
# .startswith()	text.strip().startswith("Barry")	True
# .endswith()	text.strip().endswith("(R)")	True
# .find()	text.find("(R)")	13



DB_CONFIG = {
    'dbname':   'electeds',
    'user':     'postgres',
    'password': 'Rule8-Anything-Shadow-Factory',
    'host':     '192.168.0.191',
    'port':     5432,
}