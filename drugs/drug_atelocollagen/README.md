<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Atelocollagen&quot;}]"></div>

# Atelocollagen

- **generic name:** Atelocollagen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18450](https://go.drugbank.com/drugs/DB18450) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 10:35 | 59:23 | 0/0/0 | 0/0/0 | 0/0/0 | 1,744,255/117,786 | einfracz / qwen3.8-27b | 64 | 7/56 | 64/0 | 0 |

## Coverage

- **PubMed hits:** 25471 matched, 454 returned
- **screened:** 45  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_100 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alizadeh_2023.pdf` | Alizadeh EA et al., Optimization of bioanalysis of dried bl…, Journal of pharmacological… (2023) | pd | 5 | [10.1016/j.vascn.2023.107296](https://doi.org/10.1016/j.vascn.2023.107296) | [37482323](https://www.ncbi.nlm.nih.gov/pubmed/37482323) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Arshad_2021.pdf` | Arshad U et al., Optimisation and validation of a sensit…, bioRxiv : the preprint serv… (2021) | pd | 5 | [10.1101/2021.01.13.426426](https://doi.org/10.1101/2021.01.13.426426) | [33469585](https://www.ncbi.nlm.nih.gov/pubmed/33469585) | metadata signals extractable PD data (exposure-response) |
| `Azizullah_2013.pdf` | Azizullah A et al., Ecotoxicity evaluation of a liquid dete…, Ecotoxicology (London, Engl… (2013) | pd | 5 | [10.1007/s10646-013-1091-8](https://doi.org/10.1007/s10646-013-1091-8) | [23783251](https://www.ncbi.nlm.nih.gov/pubmed/23783251) | metadata signals extractable PD data (EC50) |
| `Balhara_2025.pdf` | Balhara A et al., Cannabidiol and Δ9-tetrahydrocannabinol…, Drug metabolism and disposi… (2025) | pd | 5 | [10.1016/j.dmd.2025.100037](https://doi.org/10.1016/j.dmd.2025.100037) | [40009936](https://www.ncbi.nlm.nih.gov/pubmed/40009936) | metadata signals extractable PD data (Emax) |
| `Bhardwaj_2018.pdf` | Bhardwaj P et al., Pharmacokinetic-pharmacodynamic integra…, Research in veterinary scie… (2018) | pd | 5 | [10.1016/j.rvsc.2018.10.010](https://doi.org/10.1016/j.rvsc.2018.10.010) | [30384141](https://www.ncbi.nlm.nih.gov/pubmed/30384141) | metadata signals extractable PD data (PK/PD) |
| `Blanchet_2018.pdf` | Blanchet B et al., A PK/PD study of Delta-4 abiraterone me…, Pharmacological research (2018) | pd | 5 | [10.1016/j.phrs.2018.08.016](https://doi.org/10.1016/j.phrs.2018.08.016) | [30142421](https://www.ncbi.nlm.nih.gov/pubmed/30142421) | metadata signals extractable PD data (PK/PD) |
| `Borse_2015.pdf` | Borse SP et al., Effects of Ayurvedic Rasayana botanical…, Journal of integrative medi… (2015) | pd | 5 | [10.1016/S2095-4964(15)60173-X](https://doi.org/10.1016/S2095-4964(15)60173-X) | [26006029](https://www.ncbi.nlm.nih.gov/pubmed/26006029) | metadata signals extractable PD data (PK-PD) |
| `Brunetti_2023.pdf` | Brunetti L et al., Pharmacokinetics and Pharmacodynamics o…, Molecular nutrition & food… (2023) | pd | 5 | [10.1002/mnfr.202200550](https://doi.org/10.1002/mnfr.202200550) | [36843307](https://www.ncbi.nlm.nih.gov/pubmed/36843307) | metadata signals extractable PD data (PK-PD) |
| `Chu_1999.pdf` | Chu KM et al., Cardiovascular effect and simultaneous…, Drug metabolism and disposi… (1999) | pd | 5 |  | [10348800](https://www.ncbi.nlm.nih.gov/pubmed/10348800) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Cook_1987.pdf` | Cook JA et al., Development of acute tolerance to bumet…, Pharmaceutical research (1987) | pd | 5 | [10.1023/a:1016426110571](https://doi.org/10.1023/a:1016426110571) | [3508546](https://www.ncbi.nlm.nih.gov/pubmed/3508546) | metadata signals extractable PD data (Emax) |
| `Epemolu_2003.pdf` | Epemolu O et al., Reversal of neuromuscular blockade and…, Anesthesiology (2003) | pd | 5 | [10.1097/00000542-200309000-00018](https://doi.org/10.1097/00000542-200309000-00018) | [12960547](https://www.ncbi.nlm.nih.gov/pubmed/12960547) | metadata signals extractable PD data (effectcompartment) |
| `Esmaeili_2022.pdf` | Esmaeili T et al., Rivaroxaban population pharmacokinetic…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1111/jcpt.13673](https://doi.org/10.1111/jcpt.13673) | [35504629](https://www.ncbi.nlm.nih.gov/pubmed/35504629) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Frey_1982.pdf` | Frey BM et al., Prednisolone pharmacodynamics assessed…, Transplantation (1982) | pd | 5 | [10.1097/00007890-198206000-00002](https://doi.org/10.1097/00007890-198206000-00002) | [6213074](https://www.ncbi.nlm.nih.gov/pubmed/6213074) | metadata signals extractable PD data (EC50) |
| `Gahane_2024.pdf` | Gahane AY et al., Evaluation of Pharmacokinetic and Pharm…, Pharmaceutical research (2024) | pd | 5 | [10.1007/s11095-024-03690-6](https://doi.org/10.1007/s11095-024-03690-6) | [38519814](https://www.ncbi.nlm.nih.gov/pubmed/38519814) | metadata signals extractable PD data (PK/PD) |
| `Gomez_2015.pdf` | Gomez DS et al., Imipenem in burn patients: pharmacokine…, The Journal of antibiotics (2015) | pd | 5 | [10.1038/ja.2014.121](https://doi.org/10.1038/ja.2014.121) | [25227503](https://www.ncbi.nlm.nih.gov/pubmed/25227503) | metadata signals extractable PD data (PK/PD) |
| `Imbeault_2006.pdf` | Imbeault K et al., Pharmacokinetics and pharmacodynamics o…, Anesthesia and analgesia (2006) | pd | 5 | [10.1213/01.ane.0000195342.29133.ce](https://doi.org/10.1213/01.ane.0000195342.29133.ce) | [16492821](https://www.ncbi.nlm.nih.gov/pubmed/16492821) | metadata signals extractable PD data (effectcompartment) |
| `Kondampati_2022.pdf` | Kondampati KD et al., Pharmacokinetic-Pharmacodynamic Study o…, Journal of equine veterinar… (2022) | pd | 5 | [10.1016/j.jevs.2022.104020](https://doi.org/10.1016/j.jevs.2022.104020) | [35605881](https://www.ncbi.nlm.nih.gov/pubmed/35605881) | metadata signals extractable PD data (PK-PD) |
| `Kumar_2017.pdf` | Kumar Puttrevu S et al., Pharmacokinetic-pharmacodynamic modelin…, Naunyn-Schmiedeberg's archi… (2017) | pd | 5 | [10.1007/s00210-017-1339-6](https://doi.org/10.1007/s00210-017-1339-6) | [28190245](https://www.ncbi.nlm.nih.gov/pubmed/28190245) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Lalanne_2022.pdf` | Lalanne S et al., Diffusion of amoxicillin into heart val…, The Journal of antimicrobia… (2022) | pd | 5 | [10.1093/jac/dkac379](https://doi.org/10.1093/jac/dkac379) | [36378501](https://www.ncbi.nlm.nih.gov/pubmed/36378501) | metadata signals extractable PD data (PK/PD) |
| `Liu_2017.pdf` | Liu J et al., Altered pharmacodynamics and pharmacoki…, British journal of clinical… (2017) | pd | 5 | [10.1111/bcp.13121](https://doi.org/10.1111/bcp.13121) | [27582302](https://www.ncbi.nlm.nih.gov/pubmed/27582302) | metadata signals extractable PD data (PK/PD) |
| `Maan_2020.pdf` | Maan MK et al., Integration of PK/PD for dose optimizat…, Microbial pathogenesis (2020) | pd | 5 | [10.1016/j.micpath.2020.104097](https://doi.org/10.1016/j.micpath.2020.104097) | [32105803](https://www.ncbi.nlm.nih.gov/pubmed/32105803) | metadata signals extractable PD data (PK/PD) |
| `Minamijima_2024.pdf` | Minamijima Y et al., Evaluation of plasma and urine pharmaco…, Journal of veterinary pharm… (2024) | pd | 5 | [10.1111/jvp.13407](https://doi.org/10.1111/jvp.13407) | [37753811](https://www.ncbi.nlm.nih.gov/pubmed/37753811) | metadata signals extractable PD data (PK/PD) |
| `Morales_2025.pdf` | Morales Castro D et al., Propofol and Fentanyl Pharmacokinetics…, Annals of the American Thor… (2025) | pd | 5 | [10.1513/AnnalsATS.202407-795OC](https://doi.org/10.1513/AnnalsATS.202407-795OC) | [39383576](https://www.ncbi.nlm.nih.gov/pubmed/39383576) | metadata signals extractable PD data (PK/PD) |
| `Overbosch_1988.pdf` | Overbosch D et al., The effect of probenecid on the renal t…, British journal of clinical… (1988) | pd | 5 | [10.1111/j.1365-2125.1988.tb03281.x](https://doi.org/10.1111/j.1365-2125.1988.tb03281.x) | [3370192](https://www.ncbi.nlm.nih.gov/pubmed/3370192) | metadata signals extractable PD data (EC50) |
| `Page-Sharp_2016.pdf` | Page-Sharp M et al., Validation and Application of a Dried B…, Antimicrobial agents and ch… (2016) | pd | 5 | [10.1128/AAC.01740-15](https://doi.org/10.1128/AAC.01740-15) | [26438505](https://www.ncbi.nlm.nih.gov/pubmed/26438505) | metadata signals extractable PD data (PK/PD) |
| `Poapolathep_2022.pdf` | Poapolathep S et al., Pharmacokinetic profiles of clarithromy…, Journal of veterinary pharm… (2022) | pd | 5 | [10.1111/jvp.13034](https://doi.org/10.1111/jvp.13034) | [34845734](https://www.ncbi.nlm.nih.gov/pubmed/34845734) | metadata signals extractable PD data (PK/PD) |
| `Raj_2022.pdf` | Raj JP et al., Population Pharmacokinetics of Hydroxyc…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1002/jcph.2092](https://doi.org/10.1002/jcph.2092) | [35656997](https://www.ncbi.nlm.nih.gov/pubmed/35656997) | metadata signals extractable PD data (EC50) |
| `Rohatagi_1995.pdf` | Rohatagi S et al., Pharmacokinetic and pharmacodynamic eva…, Journal of clinical pharmac… (1995) | pd | 5 | [10.1002/j.1552-4604.1995.tb04045.x](https://doi.org/10.1002/j.1552-4604.1995.tb04045.x) | [8750370](https://www.ncbi.nlm.nih.gov/pubmed/8750370) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rohatagi_1996.pdf` | Rohatagi S et al., Pharmacokinetic/pharmacodynamic modelin…, Journal of clinical pharmac… (1996) | pd | 5 | [10.1002/j.1552-4604.1996.tb04206.x](https://doi.org/10.1002/j.1552-4604.1996.tb04206.x) | [8728344](https://www.ncbi.nlm.nih.gov/pubmed/8728344) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Salman_2015.pdf` | Salman S et al., Pharmacokinetics of Transfer of Azithro…, Antimicrobial agents and ch… (2015) | pd | 5 | [10.1128/AAC.02668-15](https://doi.org/10.1128/AAC.02668-15) | [26711756](https://www.ncbi.nlm.nih.gov/pubmed/26711756) | metadata signals extractable PD data (sigmoid) |
| `Schnepper_2020.pdf` | Schnepper M et al., Inverse liquid-solid chromatography to…, Biotechnology progress (2020) | pd | 5 | [10.1002/btpr.3048](https://doi.org/10.1002/btpr.3048) | [32663376](https://www.ncbi.nlm.nih.gov/pubmed/32663376) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Scott_2022.pdf` | Scott SC et al., Validation of a rapid liquid chromatogr…, Journal of pharmaceutical a… (2022) | pd | 5 | [10.1016/j.jpba.2021.114436](https://doi.org/10.1016/j.jpba.2021.114436) | [34735991](https://www.ncbi.nlm.nih.gov/pubmed/34735991) | metadata signals extractable PD data (exposure-response) |
| `Smits_2014.pdf` | Smits TA et al., Effects of unbound mycophenolic acid on…, Therapeutic drug monitoring (2014) | pd | 5 | [10.1097/FTD.0000000000000081](https://doi.org/10.1097/FTD.0000000000000081) | [24739663](https://www.ncbi.nlm.nih.gov/pubmed/24739663) | metadata signals extractable PD data (Emax) |
| `Waaijers_2013.pdf` | Waaijers SL et al., Toxicity of new generation flame retard…, The Science of the total en… (2013) | pd | 5 | [10.1016/j.scitotenv.2013.06.110](https://doi.org/10.1016/j.scitotenv.2013.06.110) | [23886749](https://www.ncbi.nlm.nih.gov/pubmed/23886749) | metadata signals extractable PD data (EC50) |
| `Wallace_2021.pdf` | Wallace GE et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (2021) | pd | 5 | [10.1111/jvp.12979](https://doi.org/10.1111/jvp.12979) | [34046920](https://www.ncbi.nlm.nih.gov/pubmed/34046920) | metadata signals extractable PD data (EMAX) |
| `Xu_2021.pdf` | Xu Y et al., Off-label use of letrozole in Chinese s…, British journal of clinical… (2021) | pd | 5 | [10.1111/bcp.14775](https://doi.org/10.1111/bcp.14775) | [33576060](https://www.ncbi.nlm.nih.gov/pubmed/33576060) | metadata signals extractable PD data (exposure-response) |
| `Zhang_2020.pdf` | Zhang J et al., Population pharmacokinetic/pharmacodyna…, European journal of pharmac… (2020) | pd | 5 | [10.1016/j.ejps.2020.105385](https://doi.org/10.1016/j.ejps.2020.105385) | [32454129](https://www.ncbi.nlm.nih.gov/pubmed/32454129) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zhao_2021.pdf` | Zhao W et al., Prolonged infusion of linezolid is asso…, European journal of clinica… (2021) | pd | 5 | [10.1007/s00228-020-02978-x](https://doi.org/10.1007/s00228-020-02978-x) | [32812063](https://www.ncbi.nlm.nih.gov/pubmed/32812063) | metadata signals extractable PD data (PK/PD) |
| `Zhu_2023.pdf` | Zhu Y et al., Pharmacokinetic-pharmacodynamic (PK/PD)…, Journal of ethnopharmacology (2023) | pd | 5 | [10.1016/j.jep.2023.116589](https://doi.org/10.1016/j.jep.2023.116589) | [37142149](https://www.ncbi.nlm.nih.gov/pubmed/37142149) | metadata signals extractable PD data (PK/PD) |
| `Abdul_2016.pdf` | Abdul Karim A et al., Efficacy of cocoa pod extract as antiwr…, Journal of cosmetic dermato… (2016) | pd | 4 | [10.1111/jocd.12218](https://doi.org/10.1111/jocd.12218) | [27041391](https://www.ncbi.nlm.nih.gov/pubmed/27041391) | metadata signals extractable PD data (EC50) |
| `Aydin_2022.pdf` | Aydin D et al., Lessening the toxic effect of the methy…, Environmental science and p… (2022) | pd | 4 | [10.1007/s11356-022-19396-4](https://doi.org/10.1007/s11356-022-19396-4) | [35233668](https://www.ncbi.nlm.nih.gov/pubmed/35233668) | metadata signals extractable PD data (EC50) |
| `Bonanno_1992.pdf` | Bonanno G et al., Functional evidence for multiple gamma-…, The Journal of pharmacology… (1992) | pd | 4 |  | [1352547](https://www.ncbi.nlm.nih.gov/pubmed/1352547) | metadata signals extractable PD data (EC50) |
| `Cadena-Carrera_2023.pdf` | Cadena-Carrera S et al., Green-based methods to obtain bioactive…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2022.2140802](https://doi.org/10.1080/14786419.2022.2140802) | [36370059](https://www.ncbi.nlm.nih.gov/pubmed/36370059) | metadata signals extractable PD data (EC50) |
| `Chaisawangwong_2013.pdf` | Chaisawangwong W et al., Quality assessment and scavenging activ…, Natural product research (2013) | pd | 4 | [10.1080/14786419.2012.706295](https://doi.org/10.1080/14786419.2012.706295) | [22788542](https://www.ncbi.nlm.nih.gov/pubmed/22788542) | metadata signals extractable PD data (EC50) |
| `Chhatwal_1992.pdf` | Chhatwal I et al., Isolation and characterization of draco…, Toxicon : official journal… (1992) | pd | 4 | [10.1016/0041-0101(92)90504-x](https://doi.org/10.1016/0041-0101(92)90504-x) | [1595081](https://www.ncbi.nlm.nih.gov/pubmed/1595081) | metadata signals extractable PD data (EC50) |
| `El-Mas_2003.pdf` | El-Mas MM et al., Chronic ethanol feeding potentiates alp…, Clinical and experimental h… (2003) | pd | 4 | [10.1081/ceh-120023546](https://doi.org/10.1081/ceh-120023546) | [12940474](https://www.ncbi.nlm.nih.gov/pubmed/12940474) | metadata signals extractable PD data (Emax) |
| `Gan_1988.pdf` | Gan ZR et al., Echistatin. A potent platelet aggregati…, The Journal of biological c… (1988) | pd | 4 |  | [3198653](https://www.ncbi.nlm.nih.gov/pubmed/3198653) | metadata signals extractable PD data (IC50) |
| `Gao_2013.pdf` | Gao M et al., Natural antifouling compounds produced…, Marine pollution bulletin (2013) | pd | 4 | [10.1016/j.marpolbul.2013.10.008](https://doi.org/10.1016/j.marpolbul.2013.10.008) | [24210009](https://www.ncbi.nlm.nih.gov/pubmed/24210009) | metadata signals extractable PD data (EC50) |
| `Gu_2024.pdf` | Gu D et al., Optimization of liquid fermentation con…, Preparative biochemistry &… (2024) | pd | 4 | [10.1080/10826068.2023.2297703](https://doi.org/10.1080/10826068.2023.2297703) | [38147976](https://www.ncbi.nlm.nih.gov/pubmed/38147976) | metadata signals extractable PD data (EC50) |
| `Li_2022.pdf` | Li X et al., Cordycicadins A-D, Antifeedant Polyketi…, Organic letters (2022) | pd | 4 | [10.1021/acs.orglett.2c03432](https://doi.org/10.1021/acs.orglett.2c03432) | [36394522](https://www.ncbi.nlm.nih.gov/pubmed/36394522) | metadata signals extractable PD data (EC50) |
| `Liu_2023.pdf` | Liu Y et al., Antifungal Activity of Cadinane-Type Se…, Chemistry & biodiversity (2023) | pd | 4 | [10.1002/cbdv.202300879](https://doi.org/10.1002/cbdv.202300879) | [37691010](https://www.ncbi.nlm.nih.gov/pubmed/37691010) | metadata signals extractable PD data (EC50) |
| `Madden_1990.pdf` | Madden S et al., Metabolism of the contraceptive steroid…, Journal of steroid biochemi… (1990) | pd | 4 | [10.1016/0022-4731(90)90285-z](https://doi.org/10.1016/0022-4731(90)90285-z) | [2137889](https://www.ncbi.nlm.nih.gov/pubmed/2137889) | metadata signals extractable PD data (IC50) |
| `Raybould_1992.pdf` | Raybould TJ et al., A monoclonal antibody-based immunoassay…, Journal of clinical laborat… (1992) | pd | 4 | [10.1002/jcla.1860060202](https://doi.org/10.1002/jcla.1860060202) | [1403332](https://www.ncbi.nlm.nih.gov/pubmed/1403332) | metadata signals extractable PD data (IC50) |
| `Sierosławska_2010.pdf` | Sierosławska A et al., Toxicity of cyanobacterial bloom in the…, Environmental toxicology an… (2010) | pd | 4 | [10.1002/etc.86](https://doi.org/10.1002/etc.86) | [20821478](https://www.ncbi.nlm.nih.gov/pubmed/20821478) | metadata signals extractable PD data (EC50) |
| `Tang_2024.pdf` | Tang S et al., Immobilization of Coprinus comatus with…, Preparative biochemistry &… (2024) | pd | 4 | [10.1080/10826068.2024.2345838](https://doi.org/10.1080/10826068.2024.2345838) | [38648492](https://www.ncbi.nlm.nih.gov/pubmed/38648492) | metadata signals extractable PD data (EC50) |
| `Vallejo_1999.pdf` | Vallejo B et al., Cement for stabilisation of industrial…, Journal of environmental mo… (1999) | pd | 4 | [10.1039/a903668g](https://doi.org/10.1039/a903668g) | [11529190](https://www.ncbi.nlm.nih.gov/pubmed/11529190) | metadata signals extractable PD data (EC50) |
| `Weston_2012.pdf` | Weston DP et al., Stormwater input of pyrethroid insectic…, Environmental toxicology an… (2012) | pd | 4 | [10.1002/etc.1847](https://doi.org/10.1002/etc.1847) | [22504879](https://www.ncbi.nlm.nih.gov/pubmed/22504879) | metadata signals extractable PD data (EC50) |
| `Xu_2018.pdf` | Xu H et al., Triterpenoids with antioxidant activiti…, Journal of Asian natural pr… (2018) | pd | 4 | [10.1080/10286020.2017.1321636](https://doi.org/10.1080/10286020.2017.1321636) | [28463577](https://www.ncbi.nlm.nih.gov/pubmed/28463577) | metadata signals extractable PD data (EC50) |
| `Yang_2013.pdf` | Yang F et al., Lysing activity of an indigenous algici…, Environmental technology (2013) | pd | 4 | [10.1080/09593330.2012.752872](https://doi.org/10.1080/09593330.2012.752872) | [24191475](https://www.ncbi.nlm.nih.gov/pubmed/24191475) | metadata signals extractable PD data (EC50) |
| `Bagli_1995.pdf` | Bagli M et al., Bioequivalence and absolute bioavailabi…, International journal of cl… (1995) | pgx | 8 |  | [8963481](https://www.ncbi.nlm.nih.gov/pubmed/8963481) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Becker_2010.pdf` | Becker C et al., Pharmacokinetic evaluation of idebenone, Expert opinion on drug meta… (2010) | pgx | 8 | [10.1517/17425255.2010.530656](https://doi.org/10.1517/17425255.2010.530656) | [20955109](https://www.ncbi.nlm.nih.gov/pubmed/20955109) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Byeon_2018.pdf` | Byeon JY et al., The influences of CYP2C9*1/*3 genotype…, Archives of pharmacal resea… (2018) | pgx | 8 | [10.1007/s12272-018-1070-y](https://doi.org/10.1007/s12272-018-1070-y) | [30178440](https://www.ncbi.nlm.nih.gov/pubmed/30178440) | metadata signals extractable PGX data (CYP2C9*1, PK/PD-context) |
| `Byeon_2019.pdf` | Byeon JY et al., Influence of CYP2D6 genetic polymorphis…, Archives of pharmacal resea… (2019) | pgx | 8 | [10.1007/s12272-018-1099-y](https://doi.org/10.1007/s12272-018-1099-y) | [30542809](https://www.ncbi.nlm.nih.gov/pubmed/30542809) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Byeon_2023.pdf` | Byeon JY et al., Effects of CYP2D6 and CYP2C19 genetic p…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-023-01462-1](https://doi.org/10.1007/s12272-023-01462-1) | [37728834](https://www.ncbi.nlm.nih.gov/pubmed/37728834) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Chadli_2025.pdf` | Chadli Z et al., Usefulness of thiopurines therapeutic d…, Therapie (2025) | pgx | 8 | [10.1016/j.therap.2025.03.001](https://doi.org/10.1016/j.therap.2025.03.001) | [40240270](https://www.ncbi.nlm.nih.gov/pubmed/40240270) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Cho_2023.pdf` | Cho CK et al., Effects of CYP2D6*10 allele on the phar…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-022-01422-1](https://doi.org/10.1007/s12272-022-01422-1) | [36542291](https://www.ncbi.nlm.nih.gov/pubmed/36542291) | metadata signals extractable PGX data (CYP2D6*10, PK/PD-context) |
| `Cusato_2018.pdf` | Cusato J et al., Pharmacogenetics of the anti-HCV drug s…, The Journal of antimicrobia… (2018) | pgx | 8 | [10.1093/jac/dky053](https://doi.org/10.1093/jac/dky053) | [29509884](https://www.ncbi.nlm.nih.gov/pubmed/29509884) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Dahl_1994.pdf` | Dahl ML et al., Stereoselective disposition of mianseri…, Clinical pharmacology and t… (1994) | pgx | 8 | [10.1038/clpt.1994.121](https://doi.org/10.1038/clpt.1994.121) | [8062494](https://www.ncbi.nlm.nih.gov/pubmed/8062494) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Djordjevic_2016.pdf` | Djordjevic N et al., CYP1A2 genotype affects carbamazepine p…, European journal of clinica… (2016) | pgx | 8 | [10.1007/s00228-015-2006-9](https://doi.org/10.1007/s00228-015-2006-9) | [26762380](https://www.ncbi.nlm.nih.gov/pubmed/26762380) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Fang_2024.pdf` | Fang Y et al., Association Study of Esomeprazole Pharm…, Clinical pharmacology in dr… (2024) | pgx | 8 | [10.1002/cpdd.1334](https://doi.org/10.1002/cpdd.1334) | [37772804](https://www.ncbi.nlm.nih.gov/pubmed/37772804) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Gota_2016.pdf` | Gota V et al., Pharmacokinetics and pharmacogenetics o…, Cancer chemotherapy and pha… (2016) | pgx | 8 | [10.1007/s00280-016-3126-3](https://doi.org/10.1007/s00280-016-3126-3) | [27541143](https://www.ncbi.nlm.nih.gov/pubmed/27541143) | metadata signals extractable PGX data (UGT2B7, PK/PD-context) |
| `Hu_2016.pdf` | Hu X et al., Evaluation of 24 CYP2D6 Variants on the…, Drug metabolism and disposi… (2016) | pgx | 8 | [10.1124/dmd.116.071811](https://doi.org/10.1124/dmd.116.071811) | [27538917](https://www.ncbi.nlm.nih.gov/pubmed/27538917) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Hu_2024.pdf` | Hu Y et al., Functional assessment of CYP3A4 and CYP…, Chemico-biological interact… (2024) | pgx | 8 | [10.1016/j.cbi.2024.111154](https://doi.org/10.1016/j.cbi.2024.111154) | [39025286](https://www.ncbi.nlm.nih.gov/pubmed/39025286) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hu_2026.pdf` | Hu J et al., Effects of CYP3A4 variants and drug-dru…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2026.117730](https://doi.org/10.1016/j.bcp.2026.117730) | [41571200](https://www.ncbi.nlm.nih.gov/pubmed/41571200) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Isbister_2016.pdf` | Isbister GK et al., Zero-order metoprolol pharmacokinetics…, Clinical toxicology (Philad… (2016) | pgx | 8 | [10.1080/15563650.2016.1209768](https://doi.org/10.1080/15563650.2016.1209768) | [27442605](https://www.ncbi.nlm.nih.gov/pubmed/27442605) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Jin_2012.pdf` | Jin SJ et al., The pharmacokinetics of letrozole: asso…, International journal of cl… (2012) | pgx | 8 | [10.5414/CP201709](https://doi.org/10.5414/CP201709) | [22735458](https://www.ncbi.nlm.nih.gov/pubmed/22735458) | metadata signals extractable PGX data (CYP2A6, PK/PD-context) |
| `Kong_2024.pdf` | Kong Q et al., Influence of TPMT and NUDT15 Genetic Po…, Genetic testing and molecul… (2024) | pgx | 8 | [10.1089/gtmb.2023.0605](https://doi.org/10.1089/gtmb.2023.0605) | [39084859](https://www.ncbi.nlm.nih.gov/pubmed/39084859) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Litalien_2005.pdf` | Litalien C et al., Pharmacokinetics of proton pump inhibit…, Clinical pharmacokinetics (2005) | pgx | 8 | [10.2165/00003088-200544050-00001](https://doi.org/10.2165/00003088-200544050-00001) | [15871633](https://www.ncbi.nlm.nih.gov/pubmed/15871633) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Ma_2018.pdf` | Ma Y et al., Population pharmacokinetics of theophyl…, International journal of cl… (2018) | pgx | 8 | [10.1007/s11096-018-0636-6](https://doi.org/10.1007/s11096-018-0636-6) | [29777329](https://www.ncbi.nlm.nih.gov/pubmed/29777329) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Moes_2012.pdf` | Moes DJ et al., Population pharmacokinetics and pharmac…, Clinical pharmacokinetics (2012) | pgx | 8 | [10.2165/11599710-000000000-00000](https://doi.org/10.2165/11599710-000000000-00000) | [22624503](https://www.ncbi.nlm.nih.gov/pubmed/22624503) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Moltó_2013.pdf` | Moltó J et al., Simultaneous pharmacogenetics-based pop…, Clinical pharmacokinetics (2013) | pgx | 8 | [10.1007/s40262-013-0057-6](https://doi.org/10.1007/s40262-013-0057-6) | [23494984](https://www.ncbi.nlm.nih.gov/pubmed/23494984) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Saiz-Rodríguez_2019.pdf` | Saiz-Rodríguez M et al., Polymorphisms associated with fentanyl…, Basic & clinical pharmacolo… (2019) | pgx | 8 | [10.1111/bcpt.13141](https://doi.org/10.1111/bcpt.13141) | [30281924](https://www.ncbi.nlm.nih.gov/pubmed/30281924) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Seng_2014.pdf` | Seng KY et al., CYP3A5*3 and bilirubin predict midazola…, Journal of clinical pharmac… (2014) | pgx | 8 | [10.1002/jcph.230](https://doi.org/10.1002/jcph.230) | [24214410](https://www.ncbi.nlm.nih.gov/pubmed/24214410) | metadata signals extractable PGX data (CYP3A5*3, PK/PD-context) |
| `Sindrup_1993.pdf` | Sindrup SH et al., Pharmacokinetics of citalopram in relat…, Therapeutic drug monitoring (1993) | pgx | 8 | [10.1097/00007691-199302000-00002](https://doi.org/10.1097/00007691-199302000-00002) | [8451774](https://www.ncbi.nlm.nih.gov/pubmed/8451774) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Sundell_2020.pdf` | Sundell J et al., Population Pharmacokinetics and Pharmac…, Antimicrobial agents and ch… (2020) | pgx | 8 | [10.1128/AAC.01583-19](https://doi.org/10.1128/AAC.01583-19) | [31712201](https://www.ncbi.nlm.nih.gov/pubmed/31712201) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Sundell_2022.pdf` | Sundell J et al., Effects of Enzyme Induction and Polymor…, Antimicrobial agents and ch… (2022) | pgx | 8 | [10.1128/aac.02277-21](https://doi.org/10.1128/aac.02277-21) | [36069614](https://www.ncbi.nlm.nih.gov/pubmed/36069614) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Takahashi_2026.pdf` | Takahashi N et al., Influence of pharmacokinetics-related p…, European journal of clinica… (2026) | pgx | 8 | [10.1007/s00228-025-03981-w](https://doi.org/10.1007/s00228-025-03981-w) | [41553485](https://www.ncbi.nlm.nih.gov/pubmed/41553485) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Xia_2026.pdf` | Xia H et al., Effects of CYP2C9 genetic polymorphism…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2025.117558](https://doi.org/10.1016/j.bcp.2025.117558) | [41308926](https://www.ncbi.nlm.nih.gov/pubmed/41308926) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Xu_2024.pdf` | Xu X et al., Pharmacokinetics of nirmatrelvir/ritona…, European journal of clinica… (2024) | pgx | 8 | [10.1007/s00228-024-03691-9](https://doi.org/10.1007/s00228-024-03691-9) | [38691139](https://www.ncbi.nlm.nih.gov/pubmed/38691139) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Xue_2011.pdf` | Xue L et al., Population pharmacokinetics and pharmac…, Pharmacology (2011) | pgx | 8 | [10.1159/000331856](https://doi.org/10.1159/000331856) | [22075549](https://www.ncbi.nlm.nih.gov/pubmed/22075549) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Yang_2024.pdf` | Yang J et al., Influence of UGT2B7, UGT1A4 and ABCG2 P…, European journal of drug me… (2024) | pgx | 8 | [10.1007/s13318-024-00894-4](https://doi.org/10.1007/s13318-024-00894-4) | [38709450](https://www.ncbi.nlm.nih.gov/pubmed/38709450) | metadata signals extractable PGX data (UGT2B7, PK/PD-context) |
| `Zhao_2023.pdf` | Zhao T et al., Association of CYP2C19, CYP3A4 and ABCC…, Pharmacogenomics (2023) | pgx | 8 | [10.2217/pgs-2022-0159](https://doi.org/10.2217/pgs-2022-0159) | [36718992](https://www.ncbi.nlm.nih.gov/pubmed/36718992) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Zhao_2024.pdf` | Zhao T et al., Impact of UGT1A4 and UGT2B7 polymorphis…, Pharmacogenetics and genomi… (2024) | pgx | 8 | [10.1097/FPC.0000000000000543](https://doi.org/10.1097/FPC.0000000000000543) | [39171428](https://www.ncbi.nlm.nih.gov/pubmed/39171428) | metadata signals extractable PGX data (UGT1A4, PK/PD-context) |
| `Zheng_2023.pdf` | Zheng S et al., A systematic study to evaluate the safe…, Drug metabolism and pharmac… (2023) | pgx | 8 | [10.1016/j.dmpk.2022.100468](https://doi.org/10.1016/j.dmpk.2022.100468) | [38029471](https://www.ncbi.nlm.nih.gov/pubmed/38029471) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Zhang_2016.pdf` | Zhang YT et al., Effect of Evodiamine on CYP Enzymes in…, Pharmacology (2016) | pgx | 7 | [10.1159/000443178](https://doi.org/10.1159/000443178) | [26872133](https://www.ncbi.nlm.nih.gov/pubmed/26872133) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Zhang_2024.pdf` | Zhang X et al., Effect of High Altitude Environment on…, Current drug metabolism (2024) | pgx | 7 | [10.2174/0113892002277930240201101256](https://doi.org/10.2174/0113892002277930240201101256) | [38409697](https://www.ncbi.nlm.nih.gov/pubmed/38409697) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Marinac_1995.pdf` | Marinac JS et al., Dextromethorphan polymorphic hepatic ox…, Therapeutic drug monitoring (1995) | pgx | 5 | [10.1097/00007691-199504000-00003](https://doi.org/10.1097/00007691-199504000-00003) | [7624898](https://www.ncbi.nlm.nih.gov/pubmed/7624898) | metadata signals extractable PGX data (CYP2D6) |
| `Mirzaev_2019.pdf` | Mirzaev KB et al., Genotyping and phenotyping CYP3A4\CYP3A…, Molecular biology reports (2019) | pgx | 5 | [10.1007/s11033-019-04871-y](https://doi.org/10.1007/s11033-019-04871-y) | [31102151](https://www.ncbi.nlm.nih.gov/pubmed/31102151) | metadata signals extractable PGX data (CYP3A4) |
| `Stocco_2015.pdf` | Stocco G et al., Thiopurine metabolites variations durin…, World journal of gastroente… (2015) | pgx | 5 | [10.3748/wjg.v21.i12.3571](https://doi.org/10.3748/wjg.v21.i12.3571) | [25834322](https://www.ncbi.nlm.nih.gov/pubmed/25834322) | metadata signals extractable PGX data (NAT2) |
| `Ye_2024.pdf` | Ye Z et al., CYP3A4 and CYP2C19 genetic polymorphism…, Biomedicine & pharmacothera… (2024) | pgx | 5 | [10.1016/j.biopha.2024.116421](https://doi.org/10.1016/j.biopha.2024.116421) | [38719708](https://www.ncbi.nlm.nih.gov/pubmed/38719708) | metadata signals extractable PGX data (CYP3A4) |

<sub>queue written 2026-12-12 10:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdul_2016 | irrelevant | 0 | 0 | The paper studies cocoa pod extract for cosmetic use and does not involve the drug atelocollagen or any pharmacokinetic parameters. |
| PGx | Abolfathi_1993 | not_relevant | 0 | 0 | The study investigates the pharmacogenomics of mexiletine, not atelocollagen. |
| PGx | Agergaard_2025 | not_relevant | 0 | 0 | The paper studies the pharmacogenetics of tacrolimus, not atelocollagen. |
| popPK | Ahmad_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefquinome, not atelocollagen. |
| PGx | Al-Qurain_2021 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic model for fentanyl, not atelocollagen, and does not investigate gene variants. |
| popPK | Aly_2009 | irrelevant | 0 | 0 | The paper describes the isolation and structure of a natural product from a fungus and its in vitro cytotoxicity, with no pharmacokinetic data for atelocollagen. |
| popPK | Araújo_2017 | irrelevant | 0 | 0 | The paper describes in vitro anthelmintic activity of plant proteins against nematodes and contains no pharmacokinetic data for atelocollagen. |
| popPK | Arun_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6-mercaptopurine, not atelocollagen. |
| popPK | Aydin_2022 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| popPK | Azizullah_2013 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| PGx | Bagli_1995 | not_relevant | 0 | 0 | The paper studies levomepromazine, not atelocollagen, and finds no significant pharmacogenomic effect via CYP2D6. |
| popPK | Baheti_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tenofovir, not atelocollagen. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imipenem, not atelocollagen. |
| popPK | Balhara_2025 | irrelevant | 0 | 0 | no_text gate: only 183 chars of text extracted (&lt; 400) |
| PGx | Ball_1992 | not_relevant | 0 | 0 | The paper investigates the metabolism of an ergot alkaloid (CQA 206-291), not atelocollagen. |
| popPK | Baroudi_2026 | irrelevant | 0 | 0 | The study focuses on population pharmacokinetic models for tacrolimus, not atelocollagen. |
| popPK | Becerril-Gil_2023 | irrelevant | 0 | 0 | The paper investigates the in vitro ovicidal activity of plant extracts against Haemonchus contortus, which is unrelated to the pharmacokinetics of atelocollagen. |
| PGx | Becker_2010 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of idebenone, not atelocollagen, and does not report pharmacogenomic effects. |
| popPK | Bell_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pirtobrutinib, not atelocollagen. |
| popPK | Bellapart_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nimodipine in subarachnoid hemorrhage patients, not atelocollagen. |
| popPK | Bello_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lasalocid, not atelocollagen. |
| PGx | Berger_2016 | not_relevant | 0 | 0 | The paper evaluates in vitro hepatocyte cell models for CYP activity using a phenotyping cocktail, but does not report pharmacogenomic effects (gene variants/genotypes) on the pharmacokinetics or pharmacodynamics of atelocollagen. |
| popPK | Berthaud_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefazolin, not atelocollagen. |
| popPK | Bertin_2026 | irrelevant | 0 | 0 | The study investigates the population pharmacokinetics of propofol, not atelocollagen. |
| popPK | Bhardwaj_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of marbofloxacin in goats, not atelocollagen. |
| popPK | Bhavaraju_1993 | irrelevant | 0 | 0 | The paper studies the growth of Thiobacillus ferrooxidans on sulphur particles and is unrelated to the pharmacokinetics of atelocollagen. |
| popPK | Bi_2025 | irrelevant | 0 | 0 | The paper investigates bitter peptides in soy sauce and taste mechanisms, unrelated to atelocollagen pharmacokinetics. |
| popPK | Bing_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methotrexate and its metabolite 7-hydroxymethotrexate, not atelocollagen. |
| popPK | Bista_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fentanyl, not atelocollagen. |
| popPK | Blanchet_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of abiraterone, not atelocollagen. |
| popPK | Boer-Pérez_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin, not atelocollagen. |
| popPK | Bonanno_1992 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Bouazza_2025 | irrelevant | 0 | 0 | The study models the pharmacokinetics of prednisolone in SLE patients, not atelocollagen. |
| popPK | Boudou-Rouquette_2012 | irrelevant | 0 | 0 | The paper studies sorafenib, not atelocollagen, so it does not contain PK parameters for the target drug. |
| popPK | Brooks_1991 | irrelevant | 0 | 0 | The paper is a review of skin lipid structure and function, with no mention of atelocollagen or pharmacokinetic parameters. |
| PGx | Burke_1994 | not_relevant | 0 | 0 | The paper discusses CYP450 enzyme kinetics using alkoxyresorufin probes and does not mention atelocollagen or any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| PGx | Byeon_2018 | not_relevant | 0 | 0 | The paper studies zolpidem, not atelocollagen. |
| PGx | Byeon_2019 | not_relevant | 0 | 0 | The paper reports pharmacogenomic data for tolterodine, not atelocollagen. |
| PGx | Byeon_2023 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of tolperisone, not atelocollagen. |
| popPK | Béranger_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin, not atelocollagen. |
| popPK | Büsker_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of temozolomide, not atelocollagen. |
| popPK | Cadena-Carrera_2023 | irrelevant | 0 | 0 | The paper focuses on the chemical extraction and analysis of Ilex guayusa leaves and does not mention atelocollagen or report any pharmacokinetic parameters. |
| popPK | Calderin_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pyrazinamide and isoniazid, not atelocollagen. |
| popPK | Caon_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of saquinavir mesylate, not atelocollagen. |
| PGx | Carroll_1986 | not_relevant | 0 | 0 | The paper investigates the reinforcing effects of etonitazene in different rat strains, not the pharmacokinetics or pharmacodynamics of atelocollagen. |
| popPK | Cerreta_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftazidime, not atelocollagen. |
| PGx | Chadli_2025 | not_relevant | 0 | 0 | The study focuses on therapeutic drug monitoring of thiopurines (azathioprine) in IBD and does not contain any information regarding atelocollagen. |
| popPK | Chaisawangwong_2013 | irrelevant | 0 | 0 | The paper studies the quality and scavenging activity of Siamese neem flower extract, with no mention of atelocollagen or its pharmacokinetics. |
| PGx | Chamnanphon_2021 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for efavirenz, not atelocollagen. |
| PGx | Chen_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic PK effects for noscapine, not atelocollagen. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study is a pharmacokinetic analysis of rivaroxaban, not atelocollagen. |
| popPK | Chhatwal_1992 | irrelevant | 0 | 0 | The paper is about a fish toxin and has no PK data for atelocollagen |
| PGx | Cho_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of tolperisone, not atelocollagen. |
| PGx | Cho_2023_2 | not_relevant | 0 | 0 | The study reports pharmacogenomic effects for tolperisone, not atelocollagen. |
| popPK | Chotsiri_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for chloroquine and azithromycin, not atelocollagen. |
| popPK | Chotsiri_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for primaquine and its metabolites, not atelocollagen. |
| popPK | Chu_1999 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Chupradit_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of lopinavir/ritonavir, not atelocollagen. |
| PGx | Cong_2022 | not_relevant | 0 | 0 | The paper reports pharmacogenomic parameters for olanzapine, not atelocollagen. |
| popPK | Connolly_2009 | irrelevant | 0 | 0 | The paper describes a reporter gene assay for detecting glucocorticoids in bovine urine and does not involve atelocollagen or its pharmacokinetics. |
| popPK | Cook_1987 | irrelevant | 0 | 0 | no_text gate: only 69 chars of text extracted (&lt; 400) |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for lamivudine, not atelocollagen. |
| popPK | Crass_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for polymyxin B, not atelocollagen. |
| PGx | Cusato_2018 | not_relevant | 0 | 0 | The paper investigates pharmacogenetics for sofosbuvir, not atelocollagen. |
| PGx | Cusato_2022 | not_relevant | 0 | 0 | The paper studies sofosbuvir, not atelocollagen, and explicitly states that no genetic polymorphism affected the PK parameter. |
| popPK | Czarny_2019 | irrelevant | 0 | 0 | The paper investigates the toxic effects of herbicidal ionic liquids on anaerobic microbial communities and contains no information regarding atelocollagen pharmacokinetics. |
| PGx | Dahl_1994 | not_relevant | 0 | 0 | The paper discusses the pharmacogenetics of mianserin, not atelocollagen. |
| popPK | Dai_2025 | irrelevant | 0 | 0 | The paper is a systematic review regarding the pharmacokinetics of tigecycline, not atelocollagen. |
| PGx | Datta-Mannan_2026 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (DDIs) of imlunestrant (an estrogen receptor degrader), not atelocollagen, and it does not investigate pharmacogenomic effects of gene variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Daundkar_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin and its metabolite ciprofloxacin, not atelocollagen. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on artificial intelligence in pharmaceutical science and contains no pharmacokinetic data or parameters for atelocollagen. |
| popPK | Deventer_2022 | irrelevant | 0 | 0 | The paper reports in-vitro pharmacological potency (EC50/Emax) for the synthetic cannabinoid ADB-FUBIATA, not pharmacokinetic parameters for atelocollagen. |
| PGx | Djordjevic_2016 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for carbamazepine, not atelocollagen. |
| popPK | Djordjevic_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carbamazepine, not atelocollagen. |
| PGx | Djordjevic_2025 | not_relevant | 0 | 0 | The study investigates the pharmacogenomics of carbamazepine, not atelocollagen. |
| popPK | Dobson_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of caffeine, not atelocollagen. |
| popPK | Doodnaught_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for buprenorphine in cats, not for atelocollagen. |
| popPK | Dorlo_2014 | irrelevant | 0 | 0 | The study is a population PK/PD analysis of miltefosine for visceral leishmaniasis, not atelocollagen. |
| popPK | Dova_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of marbofloxacin in goats, not atelocollagen. |
| popPK | Dragne_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rocuronium, not atelocollagen. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of levetiracetam, not atelocollagen. |
| popPK | Duranceau_2016 | irrelevant | 0 | 0 | The paper studies the toxicity of phosphorus-removal adsorbents using a bacterial assay and does not involve atelocollagen or any pharmacokinetic parameters. |
| popPK | Duthaler_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ivermectin, not atelocollagen. |
| popPK | Eksborg_1989 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of doxorubicin and 4'epi-doxorubicin, not atelocollagen. |
| popPK | El-Gaml_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and dosing of linezolid, not atelocollagen. |
| popPK | El-Mas_2003 | irrelevant | 0 | 0 | The paper studies alpha-adrenergic receptor responsiveness in rat aortas and does not involve atelocollagen or its pharmacokinetics. |
| PGx | El_2019 | not_relevant | 0 | 0 | The paper is a review on pharmacogenetics for pancreatic cancer and does not discuss atelocollagen. |
| popPK | Elazab_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tiamulin in ducks, not atelocollagen. |
| popPK | Elder_2024 | irrelevant | 0 | 0 | The paper studies trehalose as a cryoprotectant for red blood cells and does not involve atelocollagen or its pharmacokinetics. |
| popPK | Elias_2009 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for orbifloxacin, not atelocollagen. |
| popPK | Epemolu_2003 | irrelevant | 0 | 0 | no_text gate: only 164 chars of text extracted (&lt; 400) |
| popPK | Esmaeili_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, not atelocollagen. |
| PGx | Fang_2024 | not_relevant | 0 | 0 | The paper studies esomeprazole, not atelocollagen. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of linezolid, not atelocollagen. |
| popPK | Fernández_2001 | irrelevant | 0 | 0 | The paper describes the anaerobic treatment of industrial wastewater and contains no pharmacokinetic data or mention of atelocollagen. |
| popPK | Fitzsimmons_1997 | irrelevant | 0 | 0 | The study investigates the mechanism of Ca2+ release in pancreatic cells using palmitoyl-CoA and does not involve atelocollagen pharmacokinetics. |
| popPK | Fonseca_2022 | irrelevant | 0 | 0 | The paper describes the production of Copper-61 radiopharmaceuticals and does not study atelocollagen pharmacokinetics. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The paper describes a PKPD workflow in zebrafish using bedaquiline and clarithromycin as case studies, with no mention of atelocollagen. |
| popPK | Franco_2015 | irrelevant | 0 | 0 | The paper studies arsenic biotransformation in cyanobacteria and does not involve atelocollagen. |
| PGx | Frederiksen_2021 | not_relevant | 0 | 0 | The paper discusses vortioxetine, not atelocollagen. |
| popPK | Frey_1982 | irrelevant | 0 | 0 | The study focuses on prednisolone pharmacodynamics in patients and does not involve atelocollagen. |
| popPK | Friberg_2000 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of 5-fluorouracil in rats, not atelocollagen. |
| PGx | Frischer_1987 | not_relevant | 0 | 0 | The paper studies the in vitro metabolism of primaquine, not atelocollagen. |
| popPK | Gahane_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of Fmoc-F, not atelocollagen. |
| popPK | Gao_2013 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic parameters for meropenem, not atelocollagen. |
| popPK | Garg_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ciprofloxacin in neonates, not atelocollagen. |
| PGx | Gascon_1987 | not_relevant | 0 | 0 | The paper evaluates a caffeine test for N-acetyltransferase phenotyping and does not involve atelocollagen. |
| popPK | Gausi_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of isoniazid, not atelocollagen. |
| popPK | Gin_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not atelocollagen. |
| popPK | Goeyvaerts_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of canagliflozin, not atelocollagen. |
| popPK | Goeyvaerts_2026_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of mosnodenvir (a dengue antiviral), not atelocollagen. |
| popPK | Goggs_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ampicillin/sulbactam, not atelocollagen. |
| popPK | Gomez_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imipenem, not atelocollagen. |
| PGx | Gota_2016 | not_relevant | 0 | 0 | The paper focuses on 13-cis retinoic acid, not atelocollagen. |
| popPK | Goto_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of factor Xa inhibitors (apixaban, rivaroxaban, edoxaban), not atelocollagen. |
| popPK | Gregory_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetics for ketorolac in sea turtles, not atelocollagen. |
| popPK | Grogan_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dexmedetomidine, not atelocollagen. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | The paper discusses the fermentation of *Coprinus comatus* and its antioxidant activity, which is completely unrelated to the pharmacokinetics of atelocollagen. |
| PGx | Guan_2018 | not_relevant | 0 | 0 | The paper concerns the pharmacokinetics of diltiazem, not atelocollagen. |
| popPK | Han_2010 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for voriconazole, not atelocollagen. |
| popPK | Hansford_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for buprenorphine in dogs, not atelocollagen. |
| popPK | Hao_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of telmisartan and hydrochlorothiazide, not atelocollagen. |
| popPK | He_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of levofloxacin, not atelocollagen. |
| popPK | Hennis_1986 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of laudanosine (a metabolite of atracurium) in dogs, not atelocollagen. |
| popPK | Herrero_2011 | irrelevant | 0 | 0 | The paper is about the chemical extraction and characterization of polyphenols from olive leaves, not the pharmacokinetics of atelocollagen. |
| popPK | Hirt_2010 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of MDMA and its metabolites, not atelocollagen. |
| popPK | Hornik_2019 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for milrinone, not atelocollagen. |
| PGx | Hu_2016 | not_relevant | 0 | 0 | The paper evaluates CYP2D6 variants and Nebivolol metabolism, not Atelocollagen. |
| PGx | Hu_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the metabolism of clothianidin, not atelocollagen. |
| PGx | Hu_2026 | not_relevant | 0 | 0 | The paper investigates fexinidazole, not atelocollagen. |
| PGx | Huang_2019 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of telmisartan, not atelocollagen. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetylkitasamycin, not atelocollagen. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for colistin sulfate, not atelocollagen. |
| PGx | Huerta-García_2020 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the pharmacokinetics of isoniazid, not atelocollagen. |
| popPK | Hull_1998 | irrelevant | 0 | 0 | The paper describes in-vitro spectroscopic measurements of tissue-simulating phantoms containing erythrocytes and does not involve atelocollagen or any pharmacokinetic modeling. |
| popPK | Hunyadi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diclazuril, not atelocollagen. |
| popPK | Husheng_2026 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetics for vancomycin, not atelocollagen. |
| popPK | Igarashi_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vincristine, not atelocollagen. |
| popPK | Imbeault_2006 | irrelevant | 0 | 0 | no_text gate: only 129 chars of text extracted (&lt; 400) |
| PGx | Isbister_2016 | not_relevant | 0 | 0 | The paper discusses metoprolol pharmacokinetics and CYP2D6 status, but does not involve the drug atelocollagen. |
| popPK | Janssen_2015 | irrelevant | 0 | 0 | The paper is a study on ivermectin susceptibility in C. elegans and does not involve the drug atelocollagen or any pharmacokinetic modeling. |
| popPK | Jensen_2023 | irrelevant | 0 | 0 | The paper describes a method for analyzing progestins and ethinylestradiol for compliance monitoring and does not involve atelocollagen or its pharmacokinetics. |
| PGx | Jiao_1990 | not_relevant | 0 | 0 | The paper investigates the genetic control of lipoprotein particle sizes and does not involve the drug atelocollagen. |
| PGx | Jin_2012 | not_relevant | 0 | 0 | The paper studies letrozole, not atelocollagen, and explicitly states no significant association was found between CYP2A6/CYP3A5 genotypes and PK parameters. |
| popPK | Jin_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dorzagliatin and PI3K inhibitors in mice, not atelocollagen. |
| popPK | Jirasomprasert_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin, not atelocollagen. |
| popPK | Johnson_1993 | irrelevant | 0 | 0 | The paper describes the isolation and pharmacology of an endogenous arachidonic amide inhibitor of calcium channels in rat membranes and does not involve the drug atelocollagen. |
| popPK | Jung_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of donepezil, not atelocollagen. |
| popPK | Kamel_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for febuxostat, not atelocollagen. |
| popPK | Kanji_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not atelocollagen. |
| PGx | Khalid_2026 | not_relevant | 0 | 0 | This is a general review of genomic technologies and AI in medicine, with no specific mention of atelocollagen or pharmacokinetic/pharmacodynamic data. |
| popPK | Kharouba_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of levetiracetam, not atelocollagen. |
| popPK | Koele_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the tuberculosis drug BTZ-043, not atelocollagen. |
| PGx | Koller_2020 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of aripiprazole and olanzapine, not atelocollagen. |
| popPK | Kondampati_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ampicillin-cloxacillin in horses, not for atelocollagen. |
| PGx | Kong_2024 | not_relevant | 0 | 0 | The paper studies mercaptopurine pharmacokinetics, not atelocollagen. |
| popPK | Krishna_2011 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for anacetrapib, not atelocollagen. |
| PGx | Kronbach_1987 | not_relevant | 0 | 0 | The paper describes HPLC assays for CYP450 substrate metabolism and does not report pharmacogenomic effects on atelocollagen PK/PD. |
| popPK | Kumar_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of azilsartan medoxomil and chlorthalidone in rats, and does not involve atelocollagen. |
| popPK | Kumondai_2024 | irrelevant | 0 | 0 | The study focuses on lenvatinib pharmacokinetics and CYP3A biomarkers, not atelocollagen. |
| popPK | Lafaurie_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for imipenem, not atelocollagen. |
| popPK | Lan_2022 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of meropenem, not atelocollagen. |
| popPK | Lass_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for spironolactone and its metabolites, not atelocollagen. |
| popPK | Le_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ampicillin in neonates, not atelocollagen. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of ramosetron, not atelocollagen. |
| PGx | Lee_2024 | not_relevant | 0 | 0 | The paper studies the metabolism of aschantin, not atelocollagen, and does not report pharmacogenomic effects. |
| popPK | Lehnert_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amiodarone and its metabolite, not atelocollagen. |
| popPK | Lei_2017 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics and pharmacodynamics of marbofloxacin, not atelocollagen. |
| popPK | Lekka_1993 | irrelevant | 0 | 0 | The paper describes the isolation of phosphatidylglycerol as a PAF inhibitor and contains no data on atelocollagen pharmacokinetics. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Ceftiofur Sodium (and its metabolite Desfuroylceftiofur) in pigs, not atelocollagen. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Polymyxin B, not atelocollagen. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity of fungal polyketides and contains no pharmacokinetic data for atelocollagen. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rocuronium bromide in beagles, not atelocollagen. |
| popPK | Liang_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of polymyxin B, not atelocollagen. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remimazolam tosilate, not atelocollagen. |
| PGx | Lindén_1989 | not_relevant | 0 | 0 | The paper describes a method for measuring cholecystokinin in rats and does not involve atelocollagen or pharmacogenomics. |
| PGx | Ling_2024 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of voriconazole, not atelocollagen. |
| popPK | Linnehan_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefpodoxime in bottlenose dolphins, not atelocollagen. |
| PGx | Litalien_2005 | not_relevant | 0 | 0 | The paper discusses pharmacokinetics of proton pump inhibitors, not atelocollagen. |
| popPK | Liu_2017 | irrelevant | 0 | 0 | no_text gate: only 149 chars of text extracted (&lt; 400) |
| popPK | Liu_2023 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper studies the drug schisantherin B, not atelocollagen, and focuses on disease-induced metabolic changes (MAFLD) rather than a pharmacogenomic effect. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper studies the ecological toxicity of the herbicide butafenacil in marine environments and contains no pharmacokinetic data for atelocollagen. |
| PGx | Louie_1986 | not_relevant | 0 | 0 | The study focuses on adriamycin pharmacokinetics and resistance mechanisms, not atelocollagen. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper discusses graphene supercapacitors and electrochemistry, with no mention of atelocollagen or pharmacokinetics. |
| PGx | Ma_2018 | not_relevant | 0 | 0 | The paper studies theophylline pharmacokinetics, not atelocollagen. |
| popPK | Maan_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aditoprim, not atelocollagen. |
| popPK | Mace_2022 | irrelevant | 0 | 0 | The study investigates vascular reactivity in mice and does not involve atelocollagen or its pharmacokinetics. |
| PGx | Maeda_2023 | not_relevant | 0 | 0 | The paper discusses abemaciclib, not atelocollagen. |
| popPK | Manchandani_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Polymyxin B, not atelocollagen. |
| popPK | Mancini_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cytarabine, not atelocollagen. |
| popPK | Mangin_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for prednisolone/prednisone, not atelocollagen. |
| popPK | Maranchick_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pyrazinamide and ethambutol, not atelocollagen. |
| PGx | Marinac_1995 | not_relevant | 0 | 0 | The paper reports CYP2D6 polymorphism effects on dextromethorphan, not atelocollagen. |
| popPK | Martino_2022 | irrelevant | 0 | 0 | The paper evaluates the antiproliferative activity of Larrea divaricata extracts on melanoma cells and does not involve atelocollagen or pharmacokinetic parameters. |
| popPK | Mavrova_2013 | irrelevant | 0 | 0 | The paper describes the synthesis and antiproliferative properties of iminobenzimidazole derivatives in cell lines and does not contain any pharmacokinetic data for atelocollagen. |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The paper describes in vitro neurotoxicity studies on rat cortical cultures involving NMDA and glycine, with no mention of atelocollagen or its pharmacokinetics. |
| popPK | Meenks_2022 | irrelevant | 0 | 0 | The study reports population PK parameters for ceftriaxone, not atelocollagen. |
| PGx | Meng_2024 | not_relevant | 0 | 0 | The paper studies the metabolism of paclitaxel in rats and does not involve the drug atelocollagen or human pharmacogenomics. |
| popPK | Meyer_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ethaverine, not atelocollagen. |
| PGx | Milovanovic_2016 | not_relevant | 0 | 0 | The study investigates pharmacogenomics for carbamazepine, not atelocollagen. |
| popPK | Mingrone_1994 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dodecanedioic acid (C12) in rats, not for atelocollagen. |
| PGx | Mirzaev_2019 | not_relevant | 0 | 0 | The paper studies clopidogrel, not atelocollagen. |
| PGx | Moes_2012 | not_relevant | 0 | 0 | The paper reports that genetic polymorphisms had no significant influence on the pharmacokinetics of everolimus, and the drug in question is atelocollagen. |
| popPK | Moltó_2013 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of darunavir and ritonavir, not atelocollagen. |
| PGx | Moltó_2013 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of darunavir and ritonavir, not atelocollagen. |
| popPK | Morita_2016 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for hydroxychloroquine, not atelocollagen. |
| PGx | Morse_2025 | not_relevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of LSD, not atelocollagen. |
| popPK | Murata_2002 | irrelevant | 0 | 0 | The study evaluates the biomaterial efficacy (bone induction) of atelocollagen as a BMP carrier matrix in rats and does not report any pharmacokinetic disposition parameters (e.g., clearance, volume, half-life). |
| popPK | Müller_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mycophenolic acid (MPA), not atelocollagen. |
| popPK | Nagai_1998 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cisplatin, not atelocollagen. |
| popPK | Nelson_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of buprenorphine in horses, not atelocollagen. |
| popPK | Ni_2024 | irrelevant | 0 | 0 | The paper describes the herbicidal activity of essential oils on weeds and contains no pharmacokinetic data for atelocollagen. |
| popPK | Nijstad_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aprepitant, not atelocollagen. |
| PGx | Nilles_2024 | not_relevant | 0 | 0 | The paper investigates the induction of CYP3A4 by rifampicin and rifabutin in hepatocytes and does not involve atelocollagen or pharmacogenomic effects (genetic variants). |
| PGx | Nio_2022 | not_relevant | 0 | 0 | The paper studies gefitinib, not atelocollagen. |
| PGx | Oh_2017 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on oseltamivir, not atelocollagen. |
| popPK | Okai_2006 | irrelevant | 0 | 0 | The paper investigates the radical-scavenging activity of rice bran phenolic acids and does not involve atelocollagen or any pharmacokinetic parameters. |
| popPK | Oliveira_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naproxen, not atelocollagen. |
| popPK | Overbosch_1988 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of benzylpenicillin and probenecid, not atelocollagen. |
| popPK | Padari_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meropenem, not atelocollagen. |
| popPK | Paniagua-García_2023 | irrelevant | 0 | 0 | The paper describes the extraction and fractionation of compounds from hops (Humulus lupulus) and contains no data on the pharmacokinetics of atelocollagen. |
| popPK | Parke_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclosporine, not atelocollagen. |
| PGx | Perez-Paramo_2023 | not_relevant | 0 | 0 | The paper studies the metabolism of cotinine and nicotine, not the drug atelocollagen. |
| popPK | Peña-Lorenzo_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for isavuconazole, not atelocollagen. |
| PGx | Pottier_2016 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of metoclopramide, not atelocollagen, and focuses on P-gp transporter function rather than a specific gene variant. |
| popPK | Pressiat_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydroxyurea, not atelocollagen. |
| popPK | Pronk_2007 | irrelevant | 0 | 0 | The study investigates respiratory symptoms and sensitization in workers exposed to isocyanates, not the pharmacokinetics of atelocollagen. |
| popPK | Pusterla_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diclazuril, not atelocollagen. |
| popPK | Qi_2019 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of latamoxef, not atelocollagen. |
| popPK | Qin_2023 | irrelevant | 0 | 0 | The paper studies the inhibitory effects of copper nanorods on the growth of Aspergillus niger, which is an in vitro antifungal study and does not involve the drug atelocollagen. |
| PGx | Raghavan_1985 | not_relevant | 0 | 0 | The paper describes lysosomal enzyme activity defects in GM2-gangliosidosis and has no relation to atelocollagen pharmacogenomics or PK/PD. |
| popPK | Raj_2022 | irrelevant | 0 | 0 | no_text gate: only 155 chars of text extracted (&lt; 400) |
| popPK | Rao_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imipenem, not atelocollagen. |
| PGx | Rasmussen_1994 | not_relevant | 0 | 0 | The paper describes a method for quantifying theophylline metabolites, not atelocollagen, and does not report pharmacogenomic effects. |
| popPK | Roberts_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remdesivir and its metabolite GS-441524, not atelocollagen. |
| popPK | Rohatagi_1995 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of triamcinolone acetonide, not atelocollagen. |
| popPK | Rohatagi_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluocortolone, not atelocollagen. |
| popPK | Ross_2001 | irrelevant | 0 | 0 | The study is a marine toxicity test on the polychaete Galeolaria caespitosa and does not involve atelocollagen or pharmacokinetics. |
| popPK | Rossi_2024 | irrelevant | 0 | 0 | The paper focuses on the synthesis and anti-parasitic activity of SAHA analogues, not the pharmacokinetics of atelocollagen. |
| PGx | Rusakov_1991 | not_relevant | 0 | 0 | The paper describes the biochemistry of an insulin-like substance from a bivalve mollusk, not the pharmacogenomics of atelocollagen. |
| PGx | Ryu_2024 | not_relevant | 0 | 0 | The paper studies the effect of perillyl alcohol on CYP450 enzymes, not the pharmacokinetics of atelocollagen. |
| popPK | Saad_1987 | irrelevant | 0 | 0 | The paper studies the binding of leukotriene B4 to guinea pig lung membranes and does not involve the drug atelocollagen or any pharmacokinetic parameters. |
| popPK | Sadan_2023 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for nicardipine, not atelocollagen. |
| popPK | Sadan_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for nicardipine, not atelocollagen. |
| popPK | Sahin_2022 | irrelevant | 0 | 0 | The paper investigates phenolic lipids derived from cashew nut shell liquid (specifically LDT409), not atelocollagen. |
| PGx | Saiz-Rodríguez_2019 | not_relevant | 0 | 0 | The paper discusses fentanyl, not atelocollagen. |
| PGx | Saiz-Rodríguez_2019_2 | not_relevant | 0 | 0 | The paper focuses on agomelatine pharmacokinetics, whereas the query specifically asks for atelocollagen. |
| PGx | Salem_2014 | not_relevant | 0 | 0 | The paper studies efavirenz, not atelocollagen. |
| popPK | Salman_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of azithromycin, not atelocollagen. |
| popPK | Sang_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enrofloxacin and ciprofloxacin in broilers, not atelocollagen. |
| PGx | Santarpia_2016 | not_relevant | 0 | 0 | The paper is a general review of pharmacogenetics in non-small cell lung cancer (NSCLC) and does not mention atelocollagen or specific PK/PD effects of gene variants on it. |
| PGx | Santos_2024 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of rivaroxaban, not atelocollagen. |
| PGx | Schlede_1985 | not_relevant | 0 | 0 | The paper studies benzo(a)pyrene metabolism in rats, not atelocollagen. |
| popPK | Schmidt_2015 | irrelevant | 0 | 0 | The paper discusses the toxicity of non-polar narcotic compounds in algae and contains no information regarding atelocollagen or its pharmacokinetics. |
| popPK | Schouten_2025 | irrelevant | 0 | 0 | The paper describes a validated LC-MS/MS method for DNDI-0690 in mice, not a pharmacokinetic study of atelocollagen. |
| PGx | Seng_2014 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on midazolam, not atelocollagen. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study models the pharmacokinetics of ocrelizumab, not atelocollagen. |
| popPK | Sevastos_2016 | irrelevant | 0 | 0 | The paper is about fungal resistance to fungicides and has nothing to do with atelocollagen pharmacokinetics. |
| popPK | Shi_2018 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ceftazidime, not atelocollagen. |
| PGx | Shilbayeh_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on risperidone, not atelocollagen. |
| popPK | Shore_1985 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of prostaglandins and histamine on canine tracheal smooth muscle in vitro and does not involve the drug atelocollagen. |
| popPK | Shore_1987 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study on guinea pig lung using FMLP and arachidonic acid metabolites, with no mention of atelocollagen or PK parameters. |
| popPK | Siao_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amantadine, not atelocollagen. |
| popPK | Sierosławska_2010 | irrelevant | 0 | 0 | The paper studies the toxicity of cyanobacterial blooms in crustaceans and protozoans and does not mention atelocollagen or any pharmacokinetic parameters. |
| PGx | Sindrup_1993 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of citalopram, not atelocollagen. |
| popPK | Sinha_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for oxcarbazepine, not atelocollagen. |
| popPK | Skinner_1989 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rifabutin, not atelocollagen. |
| popPK | Smeets_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for midazolam and its metabolites, not atelocollagen. |
| PGx | Smeets_2022 | not_relevant | 0 | 0 | The study investigates the effect of inflammation (IL-6) on midazolam pharmacokinetics, not the effect of a gene variant/genotype on atelocollagen. |
| popPK | Smits_2014 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| popPK | Somogyi_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for florfenicol in pigs, not atelocollagen. |
| popPK | Sridharan_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of acetaminophen, not atelocollagen. |
| popPK | Steagall_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for buprenorphine, not atelocollagen. |
| PGx | Stocco_2015 | not_relevant | 0 | 0 | The paper concerns thiopurine and aminosalicylates, not atelocollagen. |
| PGx | Sun_2017 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of dexlansoprazole, not atelocollagen. |
| PGx | Sundell_2020 | not_relevant | 0 | 0 | The paper reports pharmacogenetics for Ethambutol, not atelocollagen. |
| PGx | Sundell_2022 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of isoniazid and rifampin, not atelocollagen. |
| popPK | Sunnåker_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for mitiperstat, not atelocollagen. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for 5-fluorouracil, not atelocollagen. |
| PGx | Szkutnik-Fiedler_2024 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (Olaparib/Regorafenib) in rats, not a pharmacogenomic effect on atelocollagen. |
| PGx | Takahashi_2026 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on asciminib, not atelocollagen. |
| popPK | Tan_1990 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not atelocollagen. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for 5-fluorouracil, not atelocollagen. |
| popPK | Tang_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for amoxicillin, not atelocollagen. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | no_text gate: only 142 chars of text extracted (&lt; 400) |
| popPK | Tarral_1988 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of teicoplanin, not atelocollagen. |
| popPK | Taubert_2018 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of finafloxacin, not atelocollagen. |
| popPK | Teixeira_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of meloxicam in dogs, not atelocollagen. |
| PGx | Thomas_2026 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for isoniazid, not atelocollagen. |
| popPK | Thy_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperacillin, not atelocollagen. |
| popPK | Tian_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of shuanghuanglian and azithromycin in rats, with no mention or data for atelocollagen. |
| PGx | Tlaye_2025 | not_relevant | 0 | 0 | The paper reports on aspirin, not atelocollagen. |
| popPK | Tohda_2021 | irrelevant | 0 | 0 | The paper describes the isolation of active constituents from a herbal extract (Hochuekkito) using electrophysiological techniques in Xenopus oocytes and does not involve the drug atelocollagen or its pharmacokinetics. |
| popPK | Tsai_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for asarone in rabbits, not atelocollagen. |
| popPK | Tsuji_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not atelocollagen. |
| popPK | Ulanova_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isoniazid (INH), not atelocollagen. |
| popPK | Vallejo_1999 | irrelevant | 0 | 0 | The paper discusses the cement stabilization of heavy metal industrial residues and is unrelated to the pharmacokinetics of atelocollagen. |
| popPK | Varela-González-Aller_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fludarabine, not atelocollagen. |
| popPK | Visintini_2013 | irrelevant | 0 | 0 | The paper evaluates the in vitro antiviral activity of plant extracts and does not involve atelocollagen or any pharmacokinetic parameters. |
| popPK | Vorontsova_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for misoprostol (specifically its metabolite misoprostol acid), not atelocollagen. |
| PGx | WEED_1963 | not_relevant | 0 | 0 | The paper studies copper effects on bacteria, unrelated to pharmacogenomics of atelocollagen. |
| popPK | Waaijers_2013 | irrelevant | 0 | 0 | The paper investigates the toxicity of flame retardants to Daphnia magna and does not contain any information regarding atelocollagen or its pharmacokinetics. |
| popPK | Wada_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sparsentan, not atelocollagen. |
| PGx | Wada_2023 | not_relevant | 0 | 0 | The study analyzes the population pharmacokinetics of sparsentan, not atelocollagen, and focuses on non-genetic covariates such as demographics, renal function, and drug interactions rather than pharmacogenomic effects. |
| popPK | Wallace_2021 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| PGx | Wallemacq_2009 | not_relevant | 0 | 0 | The paper discusses tacrolimus, not atelocollagen. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of meropenem, not atelocollagen. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for fluconazole, not atelocollagen. |
| popPK | Wang_2024_3 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Saxagliptin and its metabolite in rats, not for atelocollagen. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper reports pharmacokinetic parameters for dabrafenib, not atelocollagen. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper concerns polymyxin B, not atelocollagen. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper is a systematic review of pharmacokinetic models for voriconazole, a completely different drug, and does not report any data for atelocollagen. |
| PGx | Wei_2022 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of mycophenolate mofetil, not atelocollagen. |
| popPK | Weston_2012 | irrelevant | 0 | 0 | no_text gate: only 61 chars of text extracted (&lt; 400) |
| popPK | Williams_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cabozantinib, not atelocollagen. |
| PGx | Wu_2017 | not_relevant | 0 | 0 | The paper investigates the metabolism and cytotoxicity of triclosan, not atelocollagen. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The study reports the population pharmacokinetics of amoxicillin, not atelocollagen. |
| PGx | Xia_2026 | not_relevant | 0 | 0 | The paper studies trimethoprim metabolism, not atelocollagen. |
| popPK | Xiao_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for olanzapine, not atelocollagen. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper focuses on daptomycin pharmacokinetics, not atelocollagen. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The paper describes the isolation and antioxidant activity of triterpenoids from a plant, unrelated to atelocollagen pharmacokinetics. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| PGx | Xu_2024 | not_relevant | 0 | 0 | The paper reports pharmacokinetics for nirmatrelvir and ritonavir, not atelocollagen. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of enrofloxacin in largemouth bass, not atelocollagen. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper focuses on population pharmacokinetic models for vancomycin, not atelocollagen. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The study focuses on pharmacokinetic modeling and prediction for polymyxin B, not atelocollagen. |
| PGx | Xue_2011 | not_relevant | 0 | 0 | The study focuses on the pharmacogenetics of tacrolimus, not atelocollagen. |
| PGx | Xue_2017 | not_relevant | 0 | 0 | The paper studies warfarin, not atelocollagen. |
| PGx | Xue_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of tamoxifen (specifically endoxifen) and does not mention atelocollagen. |
| popPK | Yang_2013 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of apatinib, not atelocollagen. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for apatinib, not atelocollagen. |
| popPK | Yang_2023_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not atelocollagen. |
| PGx | Yang_2024 | not_relevant | 0 | 0 | The paper reports on the pharmacogenomics of lamotrigine, not atelocollagen. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of iruplinalkib, not atelocollagen. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not atelocollagen. |
| PGx | Ye_2022 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of fluvoxamine, not atelocollagen. |
| PGx | Ye_2024 | not_relevant | 0 | 0 | The paper discusses tofacitinib, not atelocollagen. |
| popPK | Ying_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Quzhou Fructus Aurantii components (neohesperidin, luteolin, nobiletin) in rats, not atelocollagen. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of sarafloxacin in Muscovy ducks, not atelocollagen. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics and does not mention atelocollagen. |
| popPK | Zajicek_1991 | irrelevant | 0 | 0 | The study is a radiological/histological analysis of cell kinetics in rat kidneys using tritiated thymidine and does not involve atelocollagen pharmacokinetics. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper is about valproic acid, not atelocollagen. |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | The paper describes the isolation and antioxidant activity of flavonoids from a plant, unrelated to atelocollagen pharmacokinetics. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper investigates dopamine receptor-mediated effects on colonic motility and contains no data on atelocollagen pharmacokinetics. |
| PGx | Zhang_2016 | not_relevant | 0 | 0 | The study investigates the effect of evodiamine on CYP enzymes in rats and does not mention atelocollagen or any gene variants. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of nifekalant, not atelocollagen. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nirmatrelvir, not atelocollagen. |
| PGx | Zhang_2024_2 | not_relevant | 0 | 0 | The paper investigates the effect of high altitude on warfarin pharmacokinetics/pharmacodynamics, not atelocollagen, and does not report pharmacogenomic effects. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for sivelestat, not atelocollagen. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for imatinib, not atelocollagen. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of tulathromycin, not atelocollagen. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not atelocollagen. |
| PGx | Zhao_2023 | not_relevant | 0 | 0 | The paper investigates voriconazole pharmacogenomics, not atelocollagen. |
| PGx | Zhao_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for lamotrigine, not atelocollagen. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper concerns plant virology (Cucumber Mosaic Virus) and does not involve atelocollagen or pharmacokinetics. |
| PGx | Zheng_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on ticagrelor PK/PD, not atelocollagen. |
| popPK | Zhi_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefathiamidine, not atelocollagen. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tigecycline, not atelocollagen. |
| popPK | Zhu_2001 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of streptomycin, not atelocollagen. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Perilla Folium compounds in rats, not atelocollagen. |
| popPK | dUscio_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of cyclosporine, not atelocollagen. |
| popPK | da_2016 | irrelevant | 0 | 0 | The paper investigates the antidiarrheal activity of a plant extract (Croton grewioides) in mice and does not involve atelocollagen. |
| popPK | de_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefepime, not atelocollagen. |
| PGx | de_2025 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for fluoxetine, not atelocollagen. |
| PGx | van_1989 | not_relevant | 0 | 0 | The paper describes bacterial evolution and glucose metabolism, which is unrelated to human pharmacogenomics or the drug atelocollagen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batelocollagen%5D&amp;body=Drug%3A%20atelocollagen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atelocollagen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
