import re, json, sys
old=[l.strip() for l in open('scripts/sitemap-old.txt') if l.strip()]
cat=open('content/catalogue.ts').read()
# catalogue slug -> group id
catmap={}
for gid, body in re.findall(r'\{ id: "([a-z-]+)", title: "[^"]+", items: \[(.*?)\]\}', cat, re.S):
    for s in re.findall(r'slug: "([^"]+)"', body): catmap[s]=gid
ind=dict((s,n) for n,s in re.findall(r'\{ name: "([^"]+)", slug: "([^"]+)" \}', cat.split('export const industries')[1]))
svc={'maintenance':'maintenance','diagnosis-and-remote-support':'diagnosis-and-remote-support','upgrading-of-software-hardware':'upgrading-of-software-hardware','advance-training':'advanced-training','process-engineering':'process-engineering','digital-services':'digital-services'}
orig=json.load(open('content/original.json'))
leg=open('content/legacy.ts').read()
base={'services':'/services','industries':'/industries','facilities':'/about/facilities','products':'/products'}
legacy={}
for sec,body in re.findall(r'  (services|industries|facilities|products): \[(.*?)\],\n', leg, re.S):
    for slug,src in re.findall(r'slug: "([^"]+)", src: "([^"]+)"', body): legacy[src]=(f"{base[sec]}/{slug}", sec)
pname={'services':'Services','industries':'Industries','facilities':'Facilities','products':'Products'}
S='/sectors/'
explicit={
 '/':('/', 'Home','Rebuilt'),
 '/about-us/':('/about','About',''),
 '/contact-us-2/':('/contact','Contact','Same form fields and contact details'),
 '/products/':('/products','Products','Was empty. Now the full product catalogue'),
 '/new-products/':('/sectors','Sectors','Was template-only. Now the sectors overview'),
 '/industries/':('/sectors#industries','Sectors','Industries served section'),
 '/facilities/':('/about/facilities','Facilities',''),
 '/corporate/':('/about/company','Corporate',''),
 '/tekogroup/':('/about/group','Group companies','Was template-only'),
 '/privacy-policy/':('/privacy','Privacy','Carried over word for word; flagged for legal review'),
 '/project/':('/projects','Projects',''),
 '/turnkey-projects/':('/projects#turnkey','Projects','Turnkey delivery section'),
 '/case-studies/':('/projects','Projects','Case studies'),
 '/sector-updates/':('/news','News & insights',''),
 '/press-room/':('/about/company#press','Corporate',''),
 '/blog/':('/news','News & insights','Was empty'),
 '/services/':('/services','Services','Services overview'),
 '/r-d/':('/about/facilities#rd','Facilities','Merged with /r-d-center/'),
 '/r-d-center/':('/about/facilities#rd','Facilities','R&D centre'),
 '/manufacturing-facilities/':('/about/facilities#manufacturing','Facilities',''),
 '/laboratory/':('/about/facilities#labs','Facilities','Nine laboratories'),
 '/our-vision/':('/about/company#vision','Corporate',''),
 '/our-mission/':('/about/company#vision','Corporate',''),
 '/brands/':('/about/company#brands','Corporate',''),
 '/subsidiaries/':('/about/company#subsidiaries','Corporate',''),
 '/innovation/':('/about/company#innovation','Corporate',''),
 '/quality-control/':('/about/company#quality','Corporate',''),
 '/social-commitments/':('/about/company#social','Corporate',''),
 '/environment/':('/about/company#environment','Corporate',''),
 '/certificates/':('/about/company#certificates','Corporate',''),
 '/people-and-talent/':('/about/careers','People and Talent',''),
 '/defence/':(S+'strategic-government','Strategic & Government','Overview, capabilities, solutions, advantages'),
 '/cables-connectors-enclosures/':(S+'strategic-government#products','Strategic & Government','Product detail tables merged in'),
 '/power/':(S+'energy-infrastructure','Energy & Infrastructure',''),
 '/position-speed-and-acceleration-measurement/':('/products/position-speed-and-acceleration-measurement','Products',''),
 '/medical-new/':(S+'healthcare-medical','Healthcare & Medical',''),
 '/brachytherapy-systems/':(S+'healthcare-medical#radiotherapy','Healthcare & Medical','Full medical product detail merged in'),
 '/treatment-planning-systems/':(S+'healthcare-medical#radiotherapy','Healthcare & Medical',''),
 '/mri-machines/':(S+'healthcare-medical#diagnostic-imaging','Healthcare & Medical',''),
 '/ct-scanners/':(S+'healthcare-medical#diagnostic-imaging','Healthcare & Medical',''),
 '/pet-ct-scanners/':(S+'healthcare-medical#diagnostic-imaging','Healthcare & Medical',''),
 '/industrial/':(S+'industrial-manufacturing','Industrial & Manufacturing',''),
 '/electronic-components/':(S+'industrial-manufacturing#products','Industrial & Manufacturing','Product tables merged in; materials moved to /products/materials'),
 '/oil-gas-2/':(S+'industrial-manufacturing','Industrial & Manufacturing','Was empty; oil & gas served via Industrial'),
 '/transformers/':(S+'energy-infrastructure#transmission-distribution','Energy & Infrastructure',''),
 '/switchgear/':(S+'energy-infrastructure#transmission-distribution','Energy & Infrastructure',''),
 '/circuit-breakers/':(S+'energy-infrastructure#transmission-distribution','Energy & Infrastructure',''),
 '/circuit-breakers-2/':(S+'energy-infrastructure#transmission-distribution','Energy & Infrastructure','Duplicate of /circuit-breakers/'),
 '/scada-systems/':(S+'energy-infrastructure#grid-modernization','Energy & Infrastructure',''),
 '/protection-relays/':(S+'energy-infrastructure#grid-modernization','Energy & Infrastructure',''),
 '/power-quality-monitoring/':(S+'energy-infrastructure#grid-modernization','Energy & Infrastructure',''),
 '/solar-systems/':(S+'energy-infrastructure#renewable-energy','Energy & Infrastructure',''),
 '/wind-energy/':(S+'energy-infrastructure#renewable-energy','Energy & Infrastructure',''),
 '/hybrid-solutions/':(S+'energy-infrastructure#renewable-energy','Energy & Infrastructure',''),
 '/industrial-robots/':(S+'industrial-manufacturing#automation-robotics','Industrial & Manufacturing',''),
 '/automation-systems/':(S+'industrial-manufacturing#automation-robotics','Industrial & Manufacturing',''),
 '/hydraulic-systems/':(S+'industrial-manufacturing#hydraulics-pneumatics','Industrial & Manufacturing',''),
 '/pneumatic-systems/':(S+'industrial-manufacturing#hydraulics-pneumatics','Industrial & Manufacturing',''),
 '/hydraulic-components/':(S+'industrial-manufacturing#hydraulics-pneumatics','Industrial & Manufacturing',''),
 '/industrial-pumps/':(S+'industrial-manufacturing#pumps-motors-valves','Industrial & Manufacturing',''),
 '/industrial-motors/':(S+'industrial-manufacturing#pumps-motors-valves','Industrial & Manufacturing',''),
 '/valves-2/':(S+'industrial-manufacturing#pumps-motors-valves','Industrial & Manufacturing','Duplicate of /valves/'),
 '/heavy-machinery/':(S+'industrial-manufacturing#industrial-machinery','Industrial & Manufacturing',''),
 '/material-handling/':(S+'industrial-manufacturing#industrial-machinery','Industrial & Manufacturing',''),
 '/specialized-equipment/':(S+'industrial-manufacturing#industrial-machinery','Industrial & Manufacturing',''),
 '/surface-treatment/':('/products#machine-tools','Product catalogue','Duplicate of /surface-treatment-equipment/'),
 '/emi-shielding/':('/products/emi-shielding','Products',''),
 '/forging-machining/':('/services/forging-machining-services','Services','Duplicate of forging & machining services'),
 '/application-finder/':('/products/application-finder','Products',''),
 '/energy/':('/industries/energy','Industries',''),
 '/oil-gas/':('/industries/oil-gas','Industries',''),
 '/shop/':('/','Retired','WooCommerce, duplicate of home. 301 to home'),
 '/cart/':('/contact','Retired','WooCommerce. 301 to quote'),
 '/checkout/':('/contact','Retired','WooCommerce. 301 to quote'),
 '/my-account/':('/contact','Retired','WooCommerce. 301 to quote'),
}
rd=['power-systems-rd-center','information-network-rd-center','iot-rd-center','analysis-technology-research-center','energy-and-electronics-materials-laboratory','optical-communications-laboratory','transmission-devices-laboratory','power-device-development-division','cyber-security-rd-office']
rows=[];miss=[]
for u in old:
    s=u.strip('/')
    if u in explicit: n,p,note=explicit[u]
    elif s in legacy: n,p,note=(legacy[s][0],pname[legacy[s][1]],'')
    elif s=='custom-systems': n,p,note=('/services/technical-supports','Services','Custom systems are listed under Technical Supports')
    elif s in svc: n,p,note=('/services#'+svc[s],'Services','')
    elif s in ind: n,p,note=('/sectors#industries','Sectors','Listed under Industries we serve')
    elif s in catmap:
        n,p,note=('/products#'+catmap[s],'Product catalogue','Category listed in the catalogue')
        if s=='metal-alloys': n='/products/materials'
    else: miss.append(u); continue
    content='verbatim' if s in orig or u=='/' else 'title only'
    rows.append({'old':u,'new':n,'page':p,'content':content,'note':note})
if miss: print('MISSING',miss); sys.exit(1)
print(len(rows),'mapped')
open('content/coverage.ts','w').write('export const coverage: { old: string; new: string; page: string; content: string; note: string }[] = '+json.dumps(rows,indent=1)+';\n')
