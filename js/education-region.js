// Self-declared education preferences, never used for authentication or permissions.
export const COUNTRY_CODES='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
export const AU_STATES=['Australian Capital Territory','New South Wales','Northern Territory','Queensland','South Australia','Tasmania','Victoria','Western Australia'];
export function readRegion(metadata={}) {
  const country=COUNTRY_CODES.includes(metadata.education_country)?metadata.education_country:'';
  const raw=typeof metadata.education_state==='string'?metadata.education_state.trim().slice(0,80):'';
  return {education_country:country,education_state:country==='AU'?(AU_STATES.includes(raw)?raw:''):country?raw:''};
}
export function mountRegion(container,metadata={}) {
  if(!container)return;
  const region=readRegion(metadata), names=new Intl.DisplayNames(['en'],{type:'region'});
  const country=container.querySelector('[data-country]'), host=container.querySelector('[data-state-host]');
  country.replaceChildren(new Option('Select country',''),...COUNTRY_CODES.map(code=>[names.of(code)||code,code]).sort((a,b)=>a[0].localeCompare(b[0])).map(([name,code])=>new Option(name,code)));
  country.value=region.education_country;
  function render(value='') {
    const control=country.value==='AU'?document.createElement('select'):document.createElement('input');
    control.id=country.id+'State';control.dataset.state='';control.name='education_state';
    if(country.value==='AU')control.replaceChildren(new Option('Select state (optional)',''),...AU_STATES.map(name=>new Option(name,name)));
    else {control.type='text';control.maxLength=80;control.placeholder='State / province / territory';control.autocomplete='address-level1';}
    control.value=value;control.disabled=!country.value;
    const label=document.createElement('label');label.htmlFor=control.id;label.textContent='State / province / territory (optional)';label.append(control);host.replaceChildren(label);
  }
  render(region.education_state);
  country.addEventListener('change',()=>render());
}
export function regionValues(container) {
  return readRegion({education_country:container.querySelector('[data-country]').value,education_state:container.querySelector('[data-state]')?.value});
}
