<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cyclomethicone 5&quot;}]"></div>

# Cyclomethicone 5

- **generic name:** Cyclomethicone 5
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11244](https://go.drugbank.com/drugs/DB11244) · **PubChem:** [CID 10913](https://pubchem.ncbi.nlm.nih.gov/compound/10913)
- **molar mass:** 370.77 g/mol (C10H30O5Si5) — DrugBank
- **groups:** approved

## About

**Description.** Cyclomethicone 5 is member of cyclomethicone, which are a group of liquid methyl siloxanes that have low viscosity and high volatility. Cyclomethicones are cyclic in structure with a monomer backbone of one silicon and two oxygen atoms bonded together. Cyclomethicone 5 is used in cosmetic and personal products as a skin emollient.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11244">DrugBank DB11244</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Sang_2015_log10CFU_mL](drugs/drug_cyclomethicone_5/pd_Sang_2015_log10CFU_mL.md) | bacterial count ← sum of concentrations of enrofloxacin and its metabolite (ciprofloxacin) · direct sigmoid Emax (Hill) effect | — | Sang K et al., Pharmacokinetic-Pharmacodynamic Modelin…, Frontiers in veterinary sci… (2015) | [10.3389/fvets.2015.00080](https://doi.org/10.3389/fvets.2015.00080) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:51 | 51:35 | 0/0/0 | 0/1/0 | 0/0/0 | 1,622,786/61,389 | einfracz / qwen3.8-27b | 54 | 3/50 | 54/0 | 0 |

## Coverage

- **PubMed hits:** 21699 matched, 436 returned
- **screened:** 42  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_103 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alizadeh_2023.pdf` | Alizadeh EA et al., Optimization of bioanalysis of dried bl…, Journal of pharmacological… (2023) | pd | 5 | [10.1016/j.vascn.2023.107296](https://doi.org/10.1016/j.vascn.2023.107296) | [37482323](https://www.ncbi.nlm.nih.gov/pubmed/37482323) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Arshad_2021.pdf` | Arshad U et al., Optimisation and validation of a sensit…, bioRxiv : the preprint serv… (2021) | pd | 5 | [10.1101/2021.01.13.426426](https://doi.org/10.1101/2021.01.13.426426) | [33469585](https://www.ncbi.nlm.nih.gov/pubmed/33469585) | metadata signals extractable PD data (exposure-response) |
| `Azizullah_2013.pdf` | Azizullah A et al., Ecotoxicity evaluation of a liquid dete…, Ecotoxicology (London, Engl… (2013) | pd | 5 | [10.1007/s10646-013-1091-8](https://doi.org/10.1007/s10646-013-1091-8) | [23783251](https://www.ncbi.nlm.nih.gov/pubmed/23783251) | metadata signals extractable PD data (EC50) |
| `Balaje_2013.pdf` | Balaje RM et al., Mutant prevention concentration and PK-…, Research in veterinary scie… (2013) | pd | 5 | [10.1016/j.rvsc.2013.07.019](https://doi.org/10.1016/j.rvsc.2013.07.019) | [23941961](https://www.ncbi.nlm.nih.gov/pubmed/23941961) | metadata signals extractable PD data (PK-PD) |
| `Bergeron_2001.pdf` | Bergeron L et al., Concentration-effect relationship of ci…, Anesthesiology (2001) | pd | 5 | [10.1097/00000542-200108000-00010](https://doi.org/10.1097/00000542-200108000-00010) | [11506100](https://www.ncbi.nlm.nih.gov/pubmed/11506100) | metadata signals extractable PD data (Concentration-effect) |
| `Bernstein_2008.pdf` | Bernstein G, Delivery of insulin to the buccal mucos…, Expert opinion on drug deli… (2008) | pd | 5 | [10.1517/17425247.5.9.1047](https://doi.org/10.1517/17425247.5.9.1047) | [18754753](https://www.ncbi.nlm.nih.gov/pubmed/18754753) | metadata signals extractable PD data (PK-PD) |
| `Blanchet_2018.pdf` | Blanchet B et al., A PK/PD study of Delta-4 abiraterone me…, Pharmacological research (2018) | pd | 5 | [10.1016/j.phrs.2018.08.016](https://doi.org/10.1016/j.phrs.2018.08.016) | [30142421](https://www.ncbi.nlm.nih.gov/pubmed/30142421) | metadata signals extractable PD data (PK/PD) |
| `Borse_2015.pdf` | Borse SP et al., Effects of Ayurvedic Rasayana botanical…, Journal of integrative medi… (2015) | pd | 5 | [10.1016/S2095-4964(15)60173-X](https://doi.org/10.1016/S2095-4964(15)60173-X) | [26006029](https://www.ncbi.nlm.nih.gov/pubmed/26006029) | metadata signals extractable PD data (PK-PD) |
| `Brunetti_2023.pdf` | Brunetti L et al., Pharmacokinetics and Pharmacodynamics o…, Molecular nutrition & food… (2023) | pd | 5 | [10.1002/mnfr.202200550](https://doi.org/10.1002/mnfr.202200550) | [36843307](https://www.ncbi.nlm.nih.gov/pubmed/36843307) | metadata signals extractable PD data (PK-PD) |
| `Castle_2016.pdf` | Castle JR et al., Comparative Pharmacokinetic/Pharmacodyn…, Journal of diabetes science… (2016) | pd | 5 | [10.1177/1932296816653141](https://doi.org/10.1177/1932296816653141) | [27325390](https://www.ncbi.nlm.nih.gov/pubmed/27325390) | metadata signals extractable PD data (PK/PD) |
| `Chu_1999.pdf` | Chu KM et al., Cardiovascular effect and simultaneous…, Drug metabolism and disposi… (1999) | pd | 5 |  | [10348800](https://www.ncbi.nlm.nih.gov/pubmed/10348800) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Esmaeili_2022.pdf` | Esmaeili T et al., Rivaroxaban population pharmacokinetic…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1111/jcpt.13673](https://doi.org/10.1111/jcpt.13673) | [35504629](https://www.ncbi.nlm.nih.gov/pubmed/35504629) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Frey_1982.pdf` | Frey BM et al., Prednisolone pharmacodynamics assessed…, Transplantation (1982) | pd | 5 | [10.1097/00007890-198206000-00002](https://doi.org/10.1097/00007890-198206000-00002) | [6213074](https://www.ncbi.nlm.nih.gov/pubmed/6213074) | metadata signals extractable PD data (EC50) |
| `Gahane_2024.pdf` | Gahane AY et al., Evaluation of Pharmacokinetic and Pharm…, Pharmaceutical research (2024) | pd | 5 | [10.1007/s11095-024-03690-6](https://doi.org/10.1007/s11095-024-03690-6) | [38519814](https://www.ncbi.nlm.nih.gov/pubmed/38519814) | metadata signals extractable PD data (PK/PD) |
| `Gianni_1995.pdf` | Gianni L et al., Nonlinear pharmacokinetics and metaboli…, Journal of clinical oncolog… (1995) | pd | 5 | [10.1200/JCO.1995.13.1.180](https://doi.org/10.1200/JCO.1995.13.1.180) | [7799018](https://www.ncbi.nlm.nih.gov/pubmed/7799018) | metadata signals extractable PD data (sigmoid) |
| `Gomez_2015.pdf` | Gomez DS et al., Imipenem in burn patients: pharmacokine…, The Journal of antibiotics (2015) | pd | 5 | [10.1038/ja.2014.121](https://doi.org/10.1038/ja.2014.121) | [25227503](https://www.ncbi.nlm.nih.gov/pubmed/25227503) | metadata signals extractable PD data (PK/PD) |
| `Hao_2007.pdf` | Hao K et al., Pharmacokinetic-pharmacodynamic modelin…, Acta pharmacologica Sinica (2007) | pd | 5 | [10.1111/j.1745-7254.2007.00556.x](https://doi.org/10.1111/j.1745-7254.2007.00556.x) | [17439731](https://www.ncbi.nlm.nih.gov/pubmed/17439731) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Kang_2021.pdf` | Kang DW et al., Pharmacokinetic-pharmacodynamic modelin…, International journal of ph… (2021) | pd | 5 | [10.1016/j.ijpharm.2021.120527](https://doi.org/10.1016/j.ijpharm.2021.120527) | [33781881](https://www.ncbi.nlm.nih.gov/pubmed/33781881) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Khalil_1994.pdf` | Khalil M et al., Pharmacokinetics and pharmacodynamics o…, Anesthesiology (1994) | pd | 5 | [10.1097/00000542-199406000-00011](https://doi.org/10.1097/00000542-199406000-00011) | [8010470](https://www.ncbi.nlm.nih.gov/pubmed/8010470) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Khalil_2014.pdf` | Khalil N et al., Bisphenol A and cardiometabolic risk fa…, The Science of the total en… (2014) | pd | 5 | [10.1016/j.scitotenv.2013.09.088](https://doi.org/10.1016/j.scitotenv.2013.09.088) | [24184549](https://www.ncbi.nlm.nih.gov/pubmed/24184549) | metadata signals extractable PD data (exposure-response) |
| `Kondampati_2022.pdf` | Kondampati KD et al., Pharmacokinetic-Pharmacodynamic Study o…, Journal of equine veterinar… (2022) | pd | 5 | [10.1016/j.jevs.2022.104020](https://doi.org/10.1016/j.jevs.2022.104020) | [35605881](https://www.ncbi.nlm.nih.gov/pubmed/35605881) | metadata signals extractable PD data (PK-PD) |
| `Kumar_2017.pdf` | Kumar Puttrevu S et al., Pharmacokinetic-pharmacodynamic modelin…, Naunyn-Schmiedeberg's archi… (2017) | pd | 5 | [10.1007/s00210-017-1339-6](https://doi.org/10.1007/s00210-017-1339-6) | [28190245](https://www.ncbi.nlm.nih.gov/pubmed/28190245) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Ladebo_2020.pdf` | Ladebo L et al., Population pharmacokinetic-pharmacodyna…, Basic & clinical pharmacolo… (2020) | pd | 5 | [10.1111/bcpt.13330](https://doi.org/10.1111/bcpt.13330) | [31597014](https://www.ncbi.nlm.nih.gov/pubmed/31597014) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Lalanne_2022.pdf` | Lalanne S et al., Diffusion of amoxicillin into heart val…, The Journal of antimicrobia… (2022) | pd | 5 | [10.1093/jac/dkac379](https://doi.org/10.1093/jac/dkac379) | [36378501](https://www.ncbi.nlm.nih.gov/pubmed/36378501) | metadata signals extractable PD data (PK/PD) |
| `Maan_2020.pdf` | Maan MK et al., Integration of PK/PD for dose optimizat…, Microbial pathogenesis (2020) | pd | 5 | [10.1016/j.micpath.2020.104097](https://doi.org/10.1016/j.micpath.2020.104097) | [32105803](https://www.ncbi.nlm.nih.gov/pubmed/32105803) | metadata signals extractable PD data (PK/PD) |
| `Minamijima_2024.pdf` | Minamijima Y et al., Evaluation of plasma and urine pharmaco…, Journal of veterinary pharm… (2024) | pd | 5 | [10.1111/jvp.13407](https://doi.org/10.1111/jvp.13407) | [37753811](https://www.ncbi.nlm.nih.gov/pubmed/37753811) | metadata signals extractable PD data (PK/PD) |
| `Moore_2015.pdf` | Moore BR et al., Pharmacokinetics of piperaquine transfe…, Antimicrobial agents and ch… (2015) | pd | 5 | [10.1128/AAC.00327-15](https://doi.org/10.1128/AAC.00327-15) | [25963980](https://www.ncbi.nlm.nih.gov/pubmed/25963980) | metadata signals extractable PD data (sigmoid) |
| `Morales_2025.pdf` | Morales Castro D et al., Propofol and Fentanyl Pharmacokinetics…, Annals of the American Thor… (2025) | pd | 5 | [10.1513/AnnalsATS.202407-795OC](https://doi.org/10.1513/AnnalsATS.202407-795OC) | [39383576](https://www.ncbi.nlm.nih.gov/pubmed/39383576) | metadata signals extractable PD data (PK/PD) |
| `Overbosch_1988.pdf` | Overbosch D et al., The effect of probenecid on the renal t…, British journal of clinical… (1988) | pd | 5 | [10.1111/j.1365-2125.1988.tb03281.x](https://doi.org/10.1111/j.1365-2125.1988.tb03281.x) | [3370192](https://www.ncbi.nlm.nih.gov/pubmed/3370192) | metadata signals extractable PD data (EC50) |
| `Page-Sharp_2016.pdf` | Page-Sharp M et al., Validation and Application of a Dried B…, Antimicrobial agents and ch… (2016) | pd | 5 | [10.1128/AAC.01740-15](https://doi.org/10.1128/AAC.01740-15) | [26438505](https://www.ncbi.nlm.nih.gov/pubmed/26438505) | metadata signals extractable PD data (PK/PD) |
| `Poapolathep_2022.pdf` | Poapolathep S et al., Pharmacokinetic profiles of clarithromy…, Journal of veterinary pharm… (2022) | pd | 5 | [10.1111/jvp.13034](https://doi.org/10.1111/jvp.13034) | [34845734](https://www.ncbi.nlm.nih.gov/pubmed/34845734) | metadata signals extractable PD data (PK/PD) |
| `Raj_2022.pdf` | Raj JP et al., Population Pharmacokinetics of Hydroxyc…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1002/jcph.2092](https://doi.org/10.1002/jcph.2092) | [35656997](https://www.ncbi.nlm.nih.gov/pubmed/35656997) | metadata signals extractable PD data (EC50) |
| `Sakanaka_2004.pdf` | Sakanaka K et al., Ocular pharmacokinetic/ pharmacodynamic…, Pharmaceutical research (2004) | pd | 5 | [10.1023/b:pham.0000026426.20012.36](https://doi.org/10.1023/b:pham.0000026426.20012.36) | [15180332](https://www.ncbi.nlm.nih.gov/pubmed/15180332) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Salman_2015.pdf` | Salman S et al., Pharmacokinetics of Transfer of Azithro…, Antimicrobial agents and ch… (2015) | pd | 5 | [10.1128/AAC.02668-15](https://doi.org/10.1128/AAC.02668-15) | [26711756](https://www.ncbi.nlm.nih.gov/pubmed/26711756) | metadata signals extractable PD data (sigmoid) |
| `Schnepper_2020.pdf` | Schnepper M et al., Inverse liquid-solid chromatography to…, Biotechnology progress (2020) | pd | 5 | [10.1002/btpr.3048](https://doi.org/10.1002/btpr.3048) | [32663376](https://www.ncbi.nlm.nih.gov/pubmed/32663376) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Scott_2022.pdf` | Scott SC et al., Validation of a rapid liquid chromatogr…, Journal of pharmaceutical a… (2022) | pd | 5 | [10.1016/j.jpba.2021.114436](https://doi.org/10.1016/j.jpba.2021.114436) | [34735991](https://www.ncbi.nlm.nih.gov/pubmed/34735991) | metadata signals extractable PD data (exposure-response) |
| `Waaijers_2013.pdf` | Waaijers SL et al., Toxicity of new generation flame retard…, The Science of the total en… (2013) | pd | 5 | [10.1016/j.scitotenv.2013.06.110](https://doi.org/10.1016/j.scitotenv.2013.06.110) | [23886749](https://www.ncbi.nlm.nih.gov/pubmed/23886749) | metadata signals extractable PD data (EC50) |
| `Zhang_2020.pdf` | Zhang J et al., Population pharmacokinetic/pharmacodyna…, European journal of pharmac… (2020) | pd | 5 | [10.1016/j.ejps.2020.105385](https://doi.org/10.1016/j.ejps.2020.105385) | [32454129](https://www.ncbi.nlm.nih.gov/pubmed/32454129) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zhu_2023.pdf` | Zhu Y et al., Pharmacokinetic-pharmacodynamic (PK/PD)…, Journal of ethnopharmacology (2023) | pd | 5 | [10.1016/j.jep.2023.116589](https://doi.org/10.1016/j.jep.2023.116589) | [37142149](https://www.ncbi.nlm.nih.gov/pubmed/37142149) | metadata signals extractable PD data (PK/PD) |
| `Zuideveld_2002.pdf` | Zuideveld KP et al., Pharmacokinetic-pharmacodynamic modelli…, European journal of pharmac… (2002) | pd | 5 | [10.1016/s0014-2999(02)01665-5](https://doi.org/10.1016/s0014-2999(02)01665-5) | [12065193](https://www.ncbi.nlm.nih.gov/pubmed/12065193) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Abdul_2016.pdf` | Abdul Karim A et al., Efficacy of cocoa pod extract as antiwr…, Journal of cosmetic dermato… (2016) | pd | 4 | [10.1111/jocd.12218](https://doi.org/10.1111/jocd.12218) | [27041391](https://www.ncbi.nlm.nih.gov/pubmed/27041391) | metadata signals extractable PD data (EC50) |
| `Aydin_2022.pdf` | Aydin D et al., Lessening the toxic effect of the methy…, Environmental science and p… (2022) | pd | 4 | [10.1007/s11356-022-19396-4](https://doi.org/10.1007/s11356-022-19396-4) | [35233668](https://www.ncbi.nlm.nih.gov/pubmed/35233668) | metadata signals extractable PD data (EC50) |
| `Baker_1993.pdf` | Baker DG et al., N-type, omega-conotoxin-sensitive Ca2+…, The American journal of phy… (1993) | pd | 4 | [10.1152/ajplung.1993.264.6.L581](https://doi.org/10.1152/ajplung.1993.264.6.L581) | [8392814](https://www.ncbi.nlm.nih.gov/pubmed/8392814) | metadata signals extractable PD data (EC50) |
| `Bonanno_1992.pdf` | Bonanno G et al., Functional evidence for multiple gamma-…, The Journal of pharmacology… (1992) | pd | 4 |  | [1352547](https://www.ncbi.nlm.nih.gov/pubmed/1352547) | metadata signals extractable PD data (EC50) |
| `Chaisawangwong_2013.pdf` | Chaisawangwong W et al., Quality assessment and scavenging activ…, Natural product research (2013) | pd | 4 | [10.1080/14786419.2012.706295](https://doi.org/10.1080/14786419.2012.706295) | [22788542](https://www.ncbi.nlm.nih.gov/pubmed/22788542) | metadata signals extractable PD data (EC50) |
| `Chhatwal_1992.pdf` | Chhatwal I et al., Isolation and characterization of draco…, Toxicon : official journal… (1992) | pd | 4 | [10.1016/0041-0101(92)90504-x](https://doi.org/10.1016/0041-0101(92)90504-x) | [1595081](https://www.ncbi.nlm.nih.gov/pubmed/1595081) | metadata signals extractable PD data (EC50) |
| `Gomes_2016.pdf` | Gomes SM et al., Flavonoids electrochemical detection in…, Talanta (2016) | pd | 4 | [10.1016/j.talanta.2016.03.083](https://doi.org/10.1016/j.talanta.2016.03.083) | [27154676](https://www.ncbi.nlm.nih.gov/pubmed/27154676) | metadata signals extractable PD data (EC50) |
| `Gorbatchuk_2001.pdf` | Gorbatchuk VV et al., Homotropic cooperative binding of organ…, Biochimica et biophysica ac… (2001) | pd | 4 | [10.1016/s0167-4838(00)00298-3](https://doi.org/10.1016/s0167-4838(00)00298-3) | [11342057](https://www.ncbi.nlm.nih.gov/pubmed/11342057) | metadata signals extractable PD data (sigmoid) |
| `Gu_2024.pdf` | Gu D et al., Optimization of liquid fermentation con…, Preparative biochemistry &… (2024) | pd | 4 | [10.1080/10826068.2023.2297703](https://doi.org/10.1080/10826068.2023.2297703) | [38147976](https://www.ncbi.nlm.nih.gov/pubmed/38147976) | metadata signals extractable PD data (EC50) |
| `Li_2022.pdf` | Li X et al., Cordycicadins A-D, Antifeedant Polyketi…, Organic letters (2022) | pd | 4 | [10.1021/acs.orglett.2c03432](https://doi.org/10.1021/acs.orglett.2c03432) | [36394522](https://www.ncbi.nlm.nih.gov/pubmed/36394522) | metadata signals extractable PD data (EC50) |
| `Liu_2023.pdf` | Liu Y et al., Antifungal Activity of Cadinane-Type Se…, Chemistry & biodiversity (2023) | pd | 4 | [10.1002/cbdv.202300879](https://doi.org/10.1002/cbdv.202300879) | [37691010](https://www.ncbi.nlm.nih.gov/pubmed/37691010) | metadata signals extractable PD data (EC50) |
| `Madden_1990.pdf` | Madden S et al., Metabolism of the contraceptive steroid…, Journal of steroid biochemi… (1990) | pd | 4 | [10.1016/0022-4731(90)90285-z](https://doi.org/10.1016/0022-4731(90)90285-z) | [2137889](https://www.ncbi.nlm.nih.gov/pubmed/2137889) | metadata signals extractable PD data (IC50) |
| `Mrabet_2016.pdf` | Mrabet A et al., Antioxidant phenolic extracts obtained…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2015.10.026](https://doi.org/10.1016/j.foodchem.2015.10.026) | [26593573](https://www.ncbi.nlm.nih.gov/pubmed/26593573) | metadata signals extractable PD data (EC50) |
| `Raybould_1992.pdf` | Raybould TJ et al., A monoclonal antibody-based immunoassay…, Journal of clinical laborat… (1992) | pd | 4 | [10.1002/jcla.1860060202](https://doi.org/10.1002/jcla.1860060202) | [1403332](https://www.ncbi.nlm.nih.gov/pubmed/1403332) | metadata signals extractable PD data (IC50) |
| `Ren_2015.pdf` | Ren X et al., Bioactivity assay of porcine relaxin ba…, Journal of pharmaceutical a… (2015) | pd | 4 | [10.1016/j.jpba.2015.04.016](https://doi.org/10.1016/j.jpba.2015.04.016) | [25935614](https://www.ncbi.nlm.nih.gov/pubmed/25935614) | metadata signals extractable PD data (EC50) |
| `Rossier_1988.pdf` | Rossier MF et al., Inositol trisphosphate isomers in angio…, Molecular and cellular endo… (1988) | pd | 4 | [10.1016/0303-7207(88)90071-8](https://doi.org/10.1016/0303-7207(88)90071-8) | [3261266](https://www.ncbi.nlm.nih.gov/pubmed/3261266) | metadata signals extractable PD data (EC50) |
| `Sierosławska_2010.pdf` | Sierosławska A et al., Toxicity of cyanobacterial bloom in the…, Environmental toxicology an… (2010) | pd | 4 | [10.1002/etc.86](https://doi.org/10.1002/etc.86) | [20821478](https://www.ncbi.nlm.nih.gov/pubmed/20821478) | metadata signals extractable PD data (EC50) |
| `Tang_2024.pdf` | Tang S et al., Immobilization of Coprinus comatus with…, Preparative biochemistry &… (2024) | pd | 4 | [10.1080/10826068.2024.2345838](https://doi.org/10.1080/10826068.2024.2345838) | [38648492](https://www.ncbi.nlm.nih.gov/pubmed/38648492) | metadata signals extractable PD data (EC50) |
| `Vallejo_1999.pdf` | Vallejo B et al., Cement for stabilisation of industrial…, Journal of environmental mo… (1999) | pd | 4 | [10.1039/a903668g](https://doi.org/10.1039/a903668g) | [11529190](https://www.ncbi.nlm.nih.gov/pubmed/11529190) | metadata signals extractable PD data (EC50) |
| `Weston_2012.pdf` | Weston DP et al., Stormwater input of pyrethroid insectic…, Environmental toxicology an… (2012) | pd | 4 | [10.1002/etc.1847](https://doi.org/10.1002/etc.1847) | [22504879](https://www.ncbi.nlm.nih.gov/pubmed/22504879) | metadata signals extractable PD data (EC50) |
| `Xu_2018.pdf` | Xu H et al., Triterpenoids with antioxidant activiti…, Journal of Asian natural pr… (2018) | pd | 4 | [10.1080/10286020.2017.1321636](https://doi.org/10.1080/10286020.2017.1321636) | [28463577](https://www.ncbi.nlm.nih.gov/pubmed/28463577) | metadata signals extractable PD data (EC50) |
| `Yedidi_2013.pdf` | Yedidi RS et al., P2' benzene carboxylic acid moiety is a…, Antimicrobial agents and ch… (2013) | pd | 4 | [10.1128/AAC.00868-13](https://doi.org/10.1128/AAC.00868-13) | [23877703](https://www.ncbi.nlm.nih.gov/pubmed/23877703) | metadata signals extractable PD data (EC50) |
| `Becker_2010.pdf` | Becker C et al., Pharmacokinetic evaluation of idebenone, Expert opinion on drug meta… (2010) | pgx | 8 | [10.1517/17425255.2010.530656](https://doi.org/10.1517/17425255.2010.530656) | [20955109](https://www.ncbi.nlm.nih.gov/pubmed/20955109) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Byeon_2018.pdf` | Byeon JY et al., The influences of CYP2C9*1/*3 genotype…, Archives of pharmacal resea… (2018) | pgx | 8 | [10.1007/s12272-018-1070-y](https://doi.org/10.1007/s12272-018-1070-y) | [30178440](https://www.ncbi.nlm.nih.gov/pubmed/30178440) | metadata signals extractable PGX data (CYP2C9*1, PK/PD-context) |
| `Byeon_2019.pdf` | Byeon JY et al., Influence of CYP2D6 genetic polymorphis…, Archives of pharmacal resea… (2019) | pgx | 8 | [10.1007/s12272-018-1099-y](https://doi.org/10.1007/s12272-018-1099-y) | [30542809](https://www.ncbi.nlm.nih.gov/pubmed/30542809) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Byeon_2023.pdf` | Byeon JY et al., Effects of CYP2D6 and CYP2C19 genetic p…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-023-01462-1](https://doi.org/10.1007/s12272-023-01462-1) | [37728834](https://www.ncbi.nlm.nih.gov/pubmed/37728834) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Chadli_2025.pdf` | Chadli Z et al., Usefulness of thiopurines therapeutic d…, Therapie (2025) | pgx | 8 | [10.1016/j.therap.2025.03.001](https://doi.org/10.1016/j.therap.2025.03.001) | [40240270](https://www.ncbi.nlm.nih.gov/pubmed/40240270) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Cho_2023.pdf` | Cho CK et al., Effects of CYP2D6*10 allele on the phar…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-022-01422-1](https://doi.org/10.1007/s12272-022-01422-1) | [36542291](https://www.ncbi.nlm.nih.gov/pubmed/36542291) | metadata signals extractable PGX data (CYP2D6*10, PK/PD-context) |
| `Cusato_2018.pdf` | Cusato J et al., Pharmacogenetics of the anti-HCV drug s…, The Journal of antimicrobia… (2018) | pgx | 8 | [10.1093/jac/dky053](https://doi.org/10.1093/jac/dky053) | [29509884](https://www.ncbi.nlm.nih.gov/pubmed/29509884) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Dahl_1994.pdf` | Dahl ML et al., Stereoselective disposition of mianseri…, Clinical pharmacology and t… (1994) | pgx | 8 | [10.1038/clpt.1994.121](https://doi.org/10.1038/clpt.1994.121) | [8062494](https://www.ncbi.nlm.nih.gov/pubmed/8062494) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Dai_2021.pdf` | Dai R et al., Genetic and clinical determinants of mi…, European journal of clinica… (2021) | pgx | 8 | [10.1007/s00228-020-02936-7](https://doi.org/10.1007/s00228-020-02936-7) | [32803290](https://www.ncbi.nlm.nih.gov/pubmed/32803290) | metadata signals extractable PGX data (SLC28A3, PK/PD-context) |
| `Djordjevic_2016.pdf` | Djordjevic N et al., CYP1A2 genotype affects carbamazepine p…, European journal of clinica… (2016) | pgx | 8 | [10.1007/s00228-015-2006-9](https://doi.org/10.1007/s00228-015-2006-9) | [26762380](https://www.ncbi.nlm.nih.gov/pubmed/26762380) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Fang_2024.pdf` | Fang Y et al., Association Study of Esomeprazole Pharm…, Clinical pharmacology in dr… (2024) | pgx | 8 | [10.1002/cpdd.1334](https://doi.org/10.1002/cpdd.1334) | [37772804](https://www.ncbi.nlm.nih.gov/pubmed/37772804) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Hu_2024.pdf` | Hu Y et al., Functional assessment of CYP3A4 and CYP…, Chemico-biological interact… (2024) | pgx | 8 | [10.1016/j.cbi.2024.111154](https://doi.org/10.1016/j.cbi.2024.111154) | [39025286](https://www.ncbi.nlm.nih.gov/pubmed/39025286) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hu_2026.pdf` | Hu J et al., Effects of CYP3A4 variants and drug-dru…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2026.117730](https://doi.org/10.1016/j.bcp.2026.117730) | [41571200](https://www.ncbi.nlm.nih.gov/pubmed/41571200) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Isbister_2016.pdf` | Isbister GK et al., Zero-order metoprolol pharmacokinetics…, Clinical toxicology (Philad… (2016) | pgx | 8 | [10.1080/15563650.2016.1209768](https://doi.org/10.1080/15563650.2016.1209768) | [27442605](https://www.ncbi.nlm.nih.gov/pubmed/27442605) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Jin_2012.pdf` | Jin SJ et al., The pharmacokinetics of letrozole: asso…, International journal of cl… (2012) | pgx | 8 | [10.5414/CP201709](https://doi.org/10.5414/CP201709) | [22735458](https://www.ncbi.nlm.nih.gov/pubmed/22735458) | metadata signals extractable PGX data (CYP2A6, PK/PD-context) |
| `Kinzig-Schippers_2005.pdf` | Kinzig-Schippers M et al., Should we use N-acetyltransferase type…, Antimicrobial agents and ch… (2005) | pgx | 8 | [10.1128/AAC.49.5.1733-1738.2005](https://doi.org/10.1128/AAC.49.5.1733-1738.2005) | [15855489](https://www.ncbi.nlm.nih.gov/pubmed/15855489) | metadata signals extractable PGX data (NAT2, PK/PD-context) |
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
| `Wang_2014.pdf` | Wang HF et al., Steady-state pharmacokinetics of siroli…, Clinical pharmacology in dr… (2014) | pgx | 8 | [10.1002/cpdd.96](https://doi.org/10.1002/cpdd.96) | [27128614](https://www.ncbi.nlm.nih.gov/pubmed/27128614) | metadata signals extractable PGX data (CYP3A5*3, PK/PD-context) |
| `Wang_2025.pdf` | Wang SY et al., Impact of metabolic enzyme activity var…, Frontiers in pharmacology (2025) | pgx | 8 | [10.3389/fphar.2025.1643618](https://doi.org/10.3389/fphar.2025.1643618) | [41019984](https://www.ncbi.nlm.nih.gov/pubmed/41019984) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Xia_2026.pdf` | Xia H et al., Effects of CYP2C9 genetic polymorphism…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2025.117558](https://doi.org/10.1016/j.bcp.2025.117558) | [41308926](https://www.ncbi.nlm.nih.gov/pubmed/41308926) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Xu_2024.pdf` | Xu X et al., Pharmacokinetics of nirmatrelvir/ritona…, European journal of clinica… (2024) | pgx | 8 | [10.1007/s00228-024-03691-9](https://doi.org/10.1007/s00228-024-03691-9) | [38691139](https://www.ncbi.nlm.nih.gov/pubmed/38691139) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Xue_2011.pdf` | Xue L et al., Population pharmacokinetics and pharmac…, Pharmacology (2011) | pgx | 8 | [10.1159/000331856](https://doi.org/10.1159/000331856) | [22075549](https://www.ncbi.nlm.nih.gov/pubmed/22075549) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Yang_2024.pdf` | Yang J et al., Influence of UGT2B7, UGT1A4 and ABCG2 P…, European journal of drug me… (2024) | pgx | 8 | [10.1007/s13318-024-00894-4](https://doi.org/10.1007/s13318-024-00894-4) | [38709450](https://www.ncbi.nlm.nih.gov/pubmed/38709450) | metadata signals extractable PGX data (UGT2B7, PK/PD-context) |
| `Zhao_2023.pdf` | Zhao T et al., Association of CYP2C19, CYP3A4 and ABCC…, Pharmacogenomics (2023) | pgx | 8 | [10.2217/pgs-2022-0159](https://doi.org/10.2217/pgs-2022-0159) | [36718992](https://www.ncbi.nlm.nih.gov/pubmed/36718992) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Zhao_2024.pdf` | Zhao T et al., Impact of UGT1A4 and UGT2B7 polymorphis…, Pharmacogenetics and genomi… (2024) | pgx | 8 | [10.1097/FPC.0000000000000543](https://doi.org/10.1097/FPC.0000000000000543) | [39171428](https://www.ncbi.nlm.nih.gov/pubmed/39171428) | metadata signals extractable PGX data (UGT1A4, PK/PD-context) |
| `Zhou_2018.pdf` | Zhou X et al., Effect of breviscapine on CYP3A metabol…, European journal of clinica… (2018) | pgx | 8 | [10.1007/s00228-017-2346-8](https://doi.org/10.1007/s00228-017-2346-8) | [28986606](https://www.ncbi.nlm.nih.gov/pubmed/28986606) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Carrasco-Portugal_2026.pdf` | Carrasco-Portugal MDC et al., Pharmacokinetics of the potassium-compe…, International journal of cl… (2026) | pgx | 7 | [10.5414/CP204709](https://doi.org/10.5414/CP204709) | [41553168](https://www.ncbi.nlm.nih.gov/pubmed/41553168) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Zhang_2024.pdf` | Zhang X et al., Effect of High Altitude Environment on…, Current drug metabolism (2024) | pgx | 7 | [10.2174/0113892002277930240201101256](https://doi.org/10.2174/0113892002277930240201101256) | [38409697](https://www.ncbi.nlm.nih.gov/pubmed/38409697) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Marinac_1995.pdf` | Marinac JS et al., Dextromethorphan polymorphic hepatic ox…, Therapeutic drug monitoring (1995) | pgx | 5 | [10.1097/00007691-199504000-00003](https://doi.org/10.1097/00007691-199504000-00003) | [7624898](https://www.ncbi.nlm.nih.gov/pubmed/7624898) | metadata signals extractable PGX data (CYP2D6) |
| `Stocco_2015.pdf` | Stocco G et al., Thiopurine metabolites variations durin…, World journal of gastroente… (2015) | pgx | 5 | [10.3748/wjg.v21.i12.3571](https://doi.org/10.3748/wjg.v21.i12.3571) | [25834322](https://www.ncbi.nlm.nih.gov/pubmed/25834322) | metadata signals extractable PGX data (NAT2) |
| `Ye_2024.pdf` | Ye Z et al., CYP3A4 and CYP2C19 genetic polymorphism…, Biomedicine & pharmacothera… (2024) | pgx | 5 | [10.1016/j.biopha.2024.116421](https://doi.org/10.1016/j.biopha.2024.116421) | [38719708](https://www.ncbi.nlm.nih.gov/pubmed/38719708) | metadata signals extractable PGX data (CYP3A4) |

<sub>queue written 2026-12-11 19:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelgawad_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rifampicin, not cyclomethicone_5. |
| popPK | Abdul_2016 | irrelevant | 0 | 0 | The study investigates the cosmetic efficacy of cocoa pod extract on human skin and contains no pharmacokinetic data for cyclomethicone_5. |
| PGx | Abolfathi_1993 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenetics of mexiletine, not cyclomethicone. |
| PGx | Agergaard_2025 | not_relevant | 0 | 0 | The paper investigates pharmacogenomics of tacrolimus, not cyclomethicone_5. |
| PGx | Al-Qurain_2021 | not_relevant | 0 | 0 | The paper reports a pharmacokinetic model for fentanyl, not cyclomethicone_5. |
| popPK | Albitar_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clozapine and norclozapine, not cyclomethicone_5. |
| popPK | Aly_2009 | irrelevant | 0 | 0 | The paper describes the isolation and cytotoxicity of natural products from a fungus and does not contain any pharmacokinetic data for cyclomethicone_5. |
| popPK | Arun_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic data for 6-mercaptopurine, not cyclomethicone_5. |
| popPK | Aydin_2022 | irrelevant | 0 | 0 | The paper is a toxicology/ecology study on plants (Pisum sativum) regarding methylisothiazolinone and vermicompost tea, containing no data on cyclomethicone_5 pharmacokinetics. |
| popPK | Azizullah_2013 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| popPK | Baheti_2011 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tenofovir, not cyclomethicone_5. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imipenem, not cyclomethicone_5. |
| popPK | Baker_1993 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of acetylcholine release in guinea pig trachea and does not involve cyclomethicone_5 or pharmacokinetic parameters. |
| popPK | Balaje_2013 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| PGx | Ball_1992 | not_relevant | 0 | 0 | The paper discusses the metabolism of the ergot alkaloid CQA 206-291, not cyclomethicone_5. |
| popPK | Bardhi_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for ampicillin in foals, not for cyclomethicone_5. |
| popPK | Becerril-Gil_2023 | irrelevant | 0 | 0 | The study focuses on the in vitro ovicidal activity of plant extracts against nematodes and does not involve pharmacokinetic analysis of cyclomethicone_5. |
| PGx | Becker_2010 | not_relevant | 0 | 0 | The paper reviews the pharmacokinetics of idebenone and does not mention cyclomethicone_5 or any pharmacogenomic effects. |
| popPK | Bellapart_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nimodipine, not cyclomethicone_5. |
| popPK | Bello_2024 | irrelevant | 0 | 0 | The paper studies lasalocid sodium in laying hens, not cyclomethicone_5. |
| PGx | Berger_2016 | not_relevant | 0 | 0 | The paper compares in vitro liver cell models for CYP activity and does not investigate cyclomethicone or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Bergeron_2001 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Berthaud_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cefazolin, not cyclomethicone_5. |
| popPK | Bertin_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of levosimendan, not cyclomethicone_5. |
| popPK | Bhamidipaty-Pelosi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of labetalol, not cyclomethicone_5. |
| popPK | Bhavaraju_1993 | irrelevant | 0 | 0 | The paper describes the bioremediation of sulphur by bacteria and is unrelated to the pharmacokinetics of cyclomethicone_5. |
| popPK | Bi_2025 | irrelevant | 0 | 0 | The paper investigates bitter peptides in soy sauce using cell-based assays and molecular docking, with no pharmacokinetic data for cyclomethicone_5. |
| popPK | Bing_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methotrexate and its metabolite, not cyclomethicone_5. |
| popPK | Bista_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fentanyl, not cyclomethicone_5. |
| popPK | Blanchet_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of abiraterone and its metabolite Δ4-abiraterone, not cyclomethicone_5. |
| popPK | Bonanno_1992 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Bouazza_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of prednisolone (a metabolite of prednisone) and does not involve cyclomethicone_5. |
| popPK | Boudou-Rouquette_2012 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of sorafenib, not cyclomethicone_5. |
| popPK | Brooks_1991 | irrelevant | 0 | 0 | The paper is a review on skin lipids and does not mention cyclomethicone_5 or report any pharmacokinetic parameters. |
| popPK | Brooks_2022 | irrelevant | 0 | 0 | The paper focuses on the population pharmacokinetics of fludarabine, not cyclomethicone_5. |
| PGx | Burke_1994 | not_relevant | 0 | 0 | The paper investigates CYP450 specificity for alkoxyresorufins and does not mention cyclomethicone_5 or any gene variant affecting its PK/PD. |
| PGx | Byeon_2018 | not_relevant | 0 | 0 | The study investigates the pharmacogenetics of zolpidem, not cyclomethicone. |
| PGx | Byeon_2019 | not_relevant | 0 | 0 | The study investigates CYP2D6 polymorphism and pharmacokinetics for tolterodine, not cyclomethicone_5. |
| PGx | Byeon_2023 | not_relevant | 0 | 0 | The paper focuses on tolperisone and CYP2D6/CYP2C19 polymorphisms, not cyclomethicone_5. |
| popPK | Béranger_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefotaxime, not cyclomethicone_5. |
| popPK | Béranger_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for piperacillin, not cyclomethicone_5. |
| popPK | Büsker_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for temozolomide, not cyclomethicone_5. |
| popPK | Calderin_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pyrazinamide and isoniazid, not cyclomethicone_5. |
| popPK | Camargo_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of linalool, not cyclomethicone_5. |
| PGx | Carrasco-Portugal_2026 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of tegoprazan, not cyclomethicone_5. |
| PGx | Carroll_1986 | not_relevant | 0 | 0 | The paper studies the behavioral effects of etonitazene in rats, not the pharmacokinetics or pharmacodynamics of cyclomethicone_5. |
| popPK | Castle_2016 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Cavallaro_2026 | irrelevant | 0 | 0 | The paper is a review of neonatal analgesia/sedation therapies (opioids, benzodiazepines, etc.) and does not contain any pharmacokinetic data for cyclomethicone_5. |
| popPK | Cerreta_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftazidime in turtles, not cyclomethicone_5. |
| PGx | Chadli_2025 | not_relevant | 0 | 0 | The paper discusses thiopurines (azathioprine) and does not mention the drug cyclomethicone_5. |
| popPK | Chaisawangwong_2013 | irrelevant | 0 | 0 | The study focuses on the quality assessment and scavenging activity of Siamese neem flower extract, not the pharmacokinetics of cyclomethicone_5. |
| popPK | Chen_2007 | irrelevant | 0 | 0 | The paper describes the synthesis and antifungal activity of chemical compounds, not the pharmacokinetics of cyclomethicone_5. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperacillin and tazobactam, not cyclomethicone_5. |
| PGx | Chen_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for noscapine, not cyclomethicone_5. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on the network pharmacology of Chelidonii Herba for COPD and does not involve cyclomethicone_5. |
| popPK | Chhatwal_1992 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of a fish venom toxin, not the pharmacokinetics of cyclomethicone_5. |
| popPK | Chinnadurai_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of meloxicam in ferrets, not cyclomethicone_5. |
| PGx | Cho_2023 | not_relevant | 0 | 10 | The paper reports pharmacogenomic effects for tolperisone, not cyclomethicone_5. |
| PGx | Cho_2023_2 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of tolperisone, not cyclomethicone_5. |
| popPK | Chotsiri_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of chloroquine and azithromycin, not cyclomethicone_5. |
| popPK | Chotsiri_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of primaquine and its metabolites, not cyclomethicone_5. |
| popPK | Chu_1999 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Chupradit_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lopinavir and ritonavir, not cyclomethicone_5. |
| popPK | Clementino-Neto_2016 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of a plant extract (Solanum paniculatum) and does not report pharmacokinetic parameters for cyclomethicone_5. |
| PGx | Cong_2022 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on olanzapine pharmacokinetics, not cyclomethicone_5. |
| popPK | Crass_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Polymyxin B, not cyclomethicone_5. |
| PGx | Cusato_2018 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for sofosbuvir, not cyclomethicone_5. |
| PGx | Cusato_2022 | not_relevant | 0 | 0 | The study concerns sofosbuvir, not cyclomethicone_5, and reports that no genetic polymorphisms affected exposure. |
| popPK | Czarny_2019 | irrelevant | 0 | 0 | The study investigates the toxic effects of herbicidal ionic liquids on biogas-producing microbial communities and does not involve the drug cyclomethicone_5. |
| PGx | Dahl_1994 | not_relevant | 0 | 0 | The paper studies mianserin, not cyclomethicone_5. |
| PGx | Dai_2021 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of mizoribine, not cyclomethicone_5. |
| popPK | Deventer_2022 | irrelevant | 0 | 0 | The paper studies the pharmacological properties of a synthetic cannabinoid (ADB-FUBIATA) in vitro, not the pharmacokinetics of cyclomethicone_5. |
| PGx | Djordjevic_2016 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on carbamazepine, not cyclomethicone_5. |
| popPK | Djordjevic_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carbamazepine, not cyclomethicone_5. |
| PGx | Djordjevic_2025 | not_relevant | 0 | 0 | The paper investigates carbamazepine, not cyclomethicone_5. |
| popPK | Dobson_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of caffeine in preterm infants, not cyclomethicone_5. |
| popPK | Dorlo_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for miltefosine, not cyclomethicone_5. |
| popPK | Dorlo_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of miltefosine, not cyclomethicone_5. |
| popPK | Dova_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for marbofloxacin in goats, not cyclomethicone_5. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of levetiracetam, not cyclomethicone_5. |
| popPK | Duthaler_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ivermectin, not cyclomethicone_5. |
| popPK | Eksborg_1989 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of doxorubicin and 4'epi-doxorubicin, not cyclomethicone_5. |
| PGx | El_2019 | not_relevant | 0 | 0 | The paper reviews pharmacogenetics for pancreatic cancer treatments (gemcitabine, FOLFIRINOX, nab-paclitaxel) and does not mention cyclomethicone_5. |
| popPK | Elazab_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tiamulin in ducks, not cyclomethicone_5. |
| popPK | Elder_2024 | irrelevant | 0 | 0 | The paper is about cryopreservation of red blood cells using trehalose and does not mention cyclomethicone_5 or its pharmacokinetics. |
| popPK | Esmaeili_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for rivaroxaban, not cyclomethicone_5. |
| PGx | Eysselein_1990 | not_relevant | 0 | 0 | The paper studies endogenous cholecystokinin (CCK) release and contains no information regarding cyclomethicone_5 or pharmacogenomics. |
| PGx | Fang_2024 | not_relevant | 0 | 0 | The paper studies Esomeprazole, not cyclomethicone_5. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for linezolid, not cyclomethicone_5. |
| popPK | Fernández_2001 | irrelevant | 0 | 0 | The paper describes wastewater treatment in a pilot plant and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Fourtillan_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefmenoxime, not cyclomethicone_5. |
| popPK | Frey_1982 | irrelevant | 0 | 0 | The paper studies prednisolone pharmacodynamics, not cyclomethicone_5 pharmacokinetics. |
| popPK | Gahane_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fmoc-F (an antimicrobial agent), not cyclomethicone_5. |
| popPK | Gama-Franceschi_2026 | irrelevant | 0 | 0 | The paper describes a bioluminescence imaging reporter system (PrismaLuc) in mice and contains no pharmacokinetic data or parameters for cyclomethicone_5. |
| popPK | Garg_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ciprofloxacin, not cyclomethicone_5. |
| PGx | Gascon_1987 | not_relevant | 0 | 0 | The paper discusses caffeine metabolism via N-acetyltransferase and does not mention or study cyclomethicone_5. |
| popPK | Gausi_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of isoniazid for tuberculosis treatment, not cyclomethicone_5. |
| popPK | Gepts_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not cyclomethicone_5. |
| popPK | Gespach_1988 | irrelevant | 0 | 0 | The paper studies vasoactive intestinal peptide receptors in human breast cancer cells and contains no data for cyclomethicone_5. |
| popPK | Gianni_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of paclitaxel, not cyclomethicone_5. |
| popPK | Gin_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not cyclomethicone_5. |
| popPK | Goggs_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ampicillin and sulbactam in dogs, not cyclomethicone_5. |
| popPK | Gomes_2016 | irrelevant | 0 | 0 | no_text gate: only 96 chars of text extracted (&lt; 400) |
| popPK | Gomez_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imipenem in burn patients, not cyclomethicone_5. |
| popPK | Gorbatchuk_2001 | irrelevant | 0 | 0 | The paper studies the binding of organic solvent vapors to solid trypsin and does not report pharmacokinetic parameters for cyclomethicone_5. |
| popPK | Grogan_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dexmedetomidine, not cyclomethicone_5. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | The paper describes the optimization of liquid fermentation conditions for the fungus *Coprinus comatus* to enhance antioxidant activity and contains no information regarding the pharmacokinetics of cyclomethicone_5. |
| PGx | Guan_2018 | not_relevant | 0 | 0 | The paper concerns the pharmacokinetics of diltiazem, not cyclomethicone_5, and reports no pharmacogenomic effects for the target drug. |
| popPK | Hanafin_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Polymyxin B, not cyclomethicone_5. |
| popPK | Hansford_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of buprenorphine in dogs, not cyclomethicone_5. |
| popPK | Hao_2007 | irrelevant | 0 | 0 | no_text gate: only 123 chars of text extracted (&lt; 400) |
| popPK | Hardiansyah_2025 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetic modeling in radiopharmaceutical therapy and does not report pharmacokinetic parameters for cyclomethicone_5. |
| popPK | He_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for levofloxacin, not for cyclomethicone_5. |
| popPK | Hirt_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MDMA and its metabolites in rats, not cyclomethicone_5. |
| popPK | Hornik_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for milrinone, not cyclomethicone_5. |
| PGx | Hu_2024 | not_relevant | 0 | 0 | The paper investigates the metabolism of the pesticide clothianidin, not the drug cyclomethicone_5. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper describes a dataset of peptide hormones and contains no pharmacokinetic data for cyclomethicone_5. |
| PGx | Hu_2026_2 | not_relevant | 0 | 0 | The paper focuses on fexinidazole, not cyclomethicone_5. |
| PGx | Huang_2019 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for Telmisartan, not cyclomethicone_5. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for acetylkitasamycin (an antibiotic) in piglets, not for the subject drug cyclomethicone_5. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper focuses on the fermentation optimization and biological activity of a medicinal mushroom (Sanghuangporus vaninii) and contains no pharmacokinetic data for cyclomethicone_5. |
| PGx | Huerta-García_2020 | not_relevant | 0 | 0 | The paper reports on the pharmacogenomics of isoniazid, not cyclomethicone. |
| popPK | Hunyadi_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of diclazuril, not cyclomethicone_5. |
| popPK | Ibrahim_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of ibrutinib in chronic lymphocytic leukemia, and cyclomethicone_5 is not the subject drug. |
| popPK | Igarashi_2021 | irrelevant | 0 | 0 | The paper is a population pharmacokinetic study of vincristine, not cyclomethicone_5. |
| PGx | Isbister_2016 | not_relevant | 0 | 0 | The paper discusses metoprolol pharmacokinetics and CYP2D6 phenotype, not cyclomethicone_5. |
| PGx | Isse_2025 | not_relevant | 0 | 0 | The paper investigates the metabolism of arachidonic acid, not the drug cyclomethicone_5. |
| popPK | Janssen_2015 | irrelevant | 0 | 0 | The paper studies ivermectin resistance in C. elegans and does not involve the drug cyclomethicone_5. |
| PGx | Jiao_1990 | not_relevant | 0 | 0 | The paper investigates the genetic control of plasma lipoprotein particle sizes in mice and does not involve the drug cyclomethicone_5 or its pharmacokinetics/pharmacodynamics. |
| PGx | Jin_2012 | not_relevant | 0 | 0 | The study focuses on the pharmacokinetics of letrozole, not cyclomethicone_5. |
| popPK | Jing_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isoniazid, not cyclomethicone_5. |
| popPK | Jirasomprasert_2025 | irrelevant | 0 | 0 | The study is a population pharmacokinetic analysis of piperacillin in infants and children, not cyclomethicone_5. |
| popPK | Johnson_1993 | irrelevant | 0 | 0 | The study focuses on the isolation of an endogenous arachidonic amide and its effect on calcium channel binding, with no mention of cyclomethicone_5 or its pharmacokinetics. |
| popPK | Jung_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of donepezil, not cyclomethicone_5. |
| popPK | Kamel_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of febuxostat, not cyclomethicone_5. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| popPK | Kapralos_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for anidulafungin, not the subject drug cyclomethicone_5. |
| PGx | Kerremans_1985 | not_relevant | 0 | 0 | The paper discusses the metabolism of cephalosporin metabolites (MTT/MTD) and their effect on clotting factors, which is unrelated to the drug cyclomethicone_5. |
| PGx | Khalid_2026 | not_relevant | 0 | 0 | The text is a general review on the future of genomics and personalized medicine and contains no specific information regarding cyclomethicone_5 or any specific pharmacokinetic/pharmacodynamic drug-gene interactions. |
| popPK | Khalil_1994 | irrelevant | 0 | 0 | no_text gate: only 78 chars of text extracted (&lt; 400) |
| popPK | Kharouba_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for levetiracetam, not cyclomethicone_5. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper studies the toxicity of polystyrene particles in C. elegans, not the pharmacokinetics of cyclomethicone_5. |
| PGx | Kinzig-Schippers_2005 | not_relevant | 0 | 0 | The paper discusses N-acetyltransferase type 2 genotyping for isoniazid, not cyclomethicone_5. |
| PGx | Kishino_2019 | not_relevant | 0 | 0 | The paper investigates cyclophosphamide, not cyclomethicone_5, and reports on micronucleus formation (toxicity/genotoxicity) rather than standard PK/PD parameters for the target drug. |
| popPK | Koele_2025 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of BTZ-043, a different drug, and does not report data for cyclomethicone_5. |
| popPK | Kondampati_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ampicillin-cloxacillin in horses, not cyclomethicone_5. |
| PGx | Kong_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on mercaptopurine, not cyclomethicone_5. |
| popPK | Kumar_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of azilsartan medoxomil and chlorthalidone in rats, and does not mention or measure cyclomethicone_5. |
| popPK | Kumondai_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lenvatinib, not cyclomethicone_5. |
| popPK | Ladebo_2020 | irrelevant | 0 | 0 | no_text gate: only 133 chars of text extracted (&lt; 400) |
| popPK | Lafaurie_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imipenem, not cyclomethicone_5. |
| popPK | Landersdorfer_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of flucloxacillin, not cyclomethicone_5. |
| popPK | Lass_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for spironolactone and its metabolites, not for cyclomethicone_5. |
| popPK | Lazarowski_1996 | irrelevant | 0 | 0 | The paper focuses on the enzymatic synthesis and receptor activity of UTP gamma S in cell lines and human tissue, with no pharmacokinetic data for cyclomethicone_5. |
| popPK | Le_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ampicillin in neonates and does not mention cyclomethicone_5. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ramosetron, not cyclomethicone_5. |
| PGx | Lee_2024 | not_relevant | 0 | 0 | The paper reports comparative metabolism of aschantin, not pharmacogenomics for cyclomethicone_5. |
| popPK | Lehnert_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for amiodarone and N-desethylamiodarone, not for cyclomethicone_5. |
| popPK | Lei_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for marbofloxacin, not cyclomethicone_5. |
| popPK | Lekka_1993 | irrelevant | 0 | 0 | The paper describes the isolation and identification of a phospholipid inhibitor of platelet activating factor in rat liver and its effects on platelets, with no mention of cyclomethicone_5 or any pharmacokinetic parameters. |
| PGx | Lennard_1994 | not_relevant | 0 | 0 | The paper describes an assay for thiopurine methyltransferase (TPMT) activity regarding thiopurine drugs, not cyclomethicone_5. |
| popPK | Lesage_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of deucrictibant, not cyclomethicone_5. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Ceftiofur Sodium (an antibiotic), not cyclomethicone_5. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes the isolation and antifeedant activity of novel polyketides from a fungus and does not involve cyclomethicone_5 or its pharmacokinetics. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of rocuronium bromide in beagles, not cyclomethicone_5. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes a synthetic biology workflow for assembling gene clusters and is unrelated to the pharmacokinetics of cyclomethicone_5. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for carfilzomib, not cyclomethicone_5. |
| PGx | Ling_2024 | not_relevant | 0 | 0 | The study analyzes the pharmacokinetics of voriconazole, whereas the query specifically requests data for cyclomethicone_5. |
| popPK | Linnehan_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetics for cefpodoxime in dolphins, not cyclomethicone_5. |
| PGx | Litalien_2005 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of proton pump inhibitors in children and does not mention cyclomethicone_5 or any related pharmacogenomic effects for that specific compound. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper reports antifungal activity of sesquiterpenes, not pharmacokinetic parameters for cyclomethicone_5. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of traditional Chinese herbal compounds in mice and does not study cyclomethicone_5. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper investigates the effect of metabolic-associated fatty liver disease (MAFLD) phenotype, not a specific gene variant/genotype, and focuses on the drug Schisantherin B, not cyclomethicone_5. |
| popPK | Lou_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eravacycline, not cyclomethicone_5. |
| popPK | Loughrey_2026 | irrelevant | 0 | 0 | The paper describes a parasitology study on Leishmania donovani dissemination in mice and contains no pharmacokinetic data for cyclomethicone_5. |
| PGx | Louie_1986 | not_relevant | 0 | 0 | The paper discusses Adriamycin (Doxorubicin), not cyclomethicone_5, and analyzes cancer cell lines rather than human genetic variants affecting drug PK/PD. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a materials science study on graphene supercapacitors and contains no pharmacokinetic data for cyclomethicone_5. |
| PGx | Ma_2018 | not_relevant | 0 | 0 | The paper discusses theophylline, not cyclomethicone_5. |
| popPK | Maan_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of aditoprim, not cyclomethicone_5. |
| popPK | Mace_2022 | irrelevant | 0 | 0 | The study investigates vascular reactivity in mouse aortas and does not involve the drug cyclomethicone_5 or report any pharmacokinetic parameters for it. |
| PGx | Maeda_2023 | not_relevant | 0 | 0 | The paper discusses abemaciclib, not cyclomethicone_5. |
| popPK | Manchandani_2018 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for polymyxin B, not cyclomethicone_5. |
| popPK | Mancini_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetics for cytarabine in dogs, not cyclomethicone_5. |
| PGx | Mandel_1980 | not_relevant | 0 | 0 | The paper studies the effects of ethanol on neuronal enzymes and does not mention cyclomethicone_5 or any genetic variants. |
| popPK | Mangin_2020 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of prednisolone, not cyclomethicone_5. |
| popPK | Maranchick_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for pyrazinamide and ethambutol, not cyclomethicone_5. |
| PGx | Marinac_1995 | not_relevant | 0 | 0 | The study reports pharmacogenomics for dextromethorphan, not cyclomethicone_5. |
| popPK | Martino_2022 | irrelevant | 0 | 0 | The paper evaluates the antiproliferative activity of plant extracts on melanoma cells and does not involve the drug cyclomethicone_5 or any pharmacokinetic analysis. |
| popPK | Marín_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of orbifloxacin in rabbits, not cyclomethicone_5. |
| popPK | McManamey_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of pimobendan in dogs, not cyclomethicone_5. |
| popPK | Meenks_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetics for ceftriaxone, not cyclomethicone_5. |
| PGx | Meng_2024 | not_relevant | 0 | 0 | The study focuses on paclitaxel metabolism in rats and does not involve cyclomethicone_5 or report pharmacogenomic effects. |
| popPK | Meyer_1983 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ethaverine, not cyclomethicone_5. |
| popPK | Miah_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary modifications of antihypertensive drugs and does not involve cyclomethicone_5 or report any pharmacokinetic parameters for it. |
| popPK | Mingrone_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dodecanedioic acid (C12), not cyclomethicone_5. |
| PGx | Moes_2012 | not_relevant | 0 | 0 | The paper studies everolimus, not cyclomethicone_5. |
| PGx | Moltó_2013 | not_relevant | 0 | 0 | The paper analyzes darunavir and ritonavir, not cyclomethicone_5. |
| PGx | Monfort_1993 | not_relevant | 0 | 0 | The paper focuses on assisted reproduction in Eld's deer and does not involve the drug cyclomethicone_5 or any pharmacogenomic analysis. |
| popPK | Moon_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quercetin, not cyclomethicone_5. |
| popPK | Moore_2015 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| PGx | Mori_1995 | not_relevant | 0 | 0 | The paper studies the effect of cigarette smoke on the mutagenic activation of carcinogens in hamsters and does not involve the drug cyclomethicone_5 or any human pharmacogenomic analysis. |
| popPK | Morita_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxychloroquine, not cyclomethicone_5. |
| popPK | Mrabet_2016 | irrelevant | 0 | 0 | The paper concerns the extraction of antioxidant phenolic extracts from dates and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Nagai_1998 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of cisplatin, not cyclomethicone_5. |
| popPK | Ngara_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clofazimine, not cyclomethicone_5. |
| popPK | Ni_2024 | irrelevant | 0 | 0 | The paper describes the herbicidal activity of essential oils on weeds, not the pharmacokinetics of cyclomethicone. |
| popPK | Nikolic_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tamsulosin, not cyclomethicone_5. |
| PGx | Nilles_2024 | not_relevant | 0 | 0 | The paper investigates the interaction potential of rifampicin and rifabutin on CYP3A4/P-gp in hepatocytes and does not mention cyclomethicone_5 or any pharmacogenomic effect on its pharmacokinetics/pharmacodynamics. |
| PGx | Nio_2022 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of gefitinib, not cyclomethicone_5. |
| PGx | Oh_2017 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of oseltamivir, not cyclomethicone_5. |
| popPK | Okai_2006 | irrelevant | 0 | 0 | The paper investigates the radical-scavenging activity of phenolic acids in rice bran extracts and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Oliveira_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of naproxen, not cyclomethicone_5. |
| popPK | Overbosch_1988 | irrelevant | 0 | 0 | The paper studies benzylpenicillin and probenecid in humans, not cyclomethicone. |
| popPK | Padari_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of meropenem, not cyclomethicone_5. |
| popPK | Paniagua-García_2023 | irrelevant | 0 | 0 | The paper is about the extraction and fractionation of chemical compounds from hops (Humulus lupulus) and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Parke_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cyclosporine, not cyclomethicone_5. |
| PGx | Patel_2019 | not_relevant | 0 | 0 | The paper studies a drug-herb interaction involving atorvastatin and metformin, not cyclomethicone, and does not report pharmacogenomic effects. |
| PGx | Perez-Paramo_2023 | not_relevant | 0 | 0 | The paper investigates the metabolism of cotinine (a nicotine metabolite), not cyclomethicone_5. |
| popPK | Peña-Lorenzo_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isavuconazole, not cyclomethicone_5. |
| PGx | Pottier_2016 | not_relevant | 0 | 0 | The paper studies the effect of P-glycoprotein on metoclopramide, not cyclomethicone_5. |
| popPK | Pressiat_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxyurea, not cyclomethicone_5. |
| popPK | Pusterla_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diclazuril in horses, not cyclomethicone_5. |
| popPK | Puszkiel_2024 | irrelevant | 0 | 0 | The study concerns the population pharmacokinetics of nivolumab, not cyclomethicone_5. |
| popPK | Pérez-Guillé_2018 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of dexmedetomidine, not cyclomethicone_5. |
| PGx | Raghavan_1985 | not_relevant | 0 | 0 | The paper studies GM2-ganglioside metabolism and diagnosis in fibroblasts, with no mention of cyclomethicone_5 or any drug PK/PD. |
| popPK | Raj_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of hydroxychloroquine, not cyclomethicone_5. |
| popPK | Rao_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetics for imipenem, not cyclomethicone_5. |
| popPK | Ren_2015 | irrelevant | 0 | 0 | The study describes a bioactivity assay for porcine relaxin and does not involve cyclomethicone_5 or pharmacokinetic parameters. |
| popPK | Roberts_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remdesivir and its metabolite GS-441524, not cyclomethicone_5. |
| popPK | Rossi_2024 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on SAHA analogues for parasitic diseases and contains no pharmacokinetic data or parameters for cyclomethicone_5. |
| popPK | Rossier_1988 | irrelevant | 0 | 0 | no_text gate: only 85 chars of text extracted (&lt; 400) |
| PGx | Rusakov_1991 | not_relevant | 0 | 0 | The paper discusses an insulin-like substance from a mollusk and has no relation to the drug cyclomethicone_5 or human pharmacogenomics. |
| PGx | Ryu_2024 | not_relevant | 0 | 0 | The paper discusses perillyl alcohol and CYP450 enzymes but does not mention cyclomethicone_5 or any gene variants affecting its PK/PD. |
| popPK | Saad_1987 | irrelevant | 0 | 0 | The paper studies leukotriene B4 binding in guinea pig lungs and contains no data on cyclomethicone_5 pharmacokinetics. |
| popPK | Sadan_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nicardipine, not cyclomethicone_5. |
| popPK | Sadan_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nicardipine, not cyclomethicone_5. |
| popPK | Sahin_2022 | irrelevant | 0 | 0 | The paper describes pharmacokinetics for CNSL derivatives (specifically LDT409), not cyclomethicone_5. |
| PGx | Saiz-Rodríguez_2019 | not_relevant | 0 | 0 | The paper discusses fentanyl pharmacogenomics, which is unrelated to cyclomethicone_5. |
| PGx | Saiz-Rodríguez_2019_2 | not_relevant | 0 | 0 | The paper analyzes pharmacogenomics of agomelatine, not cyclomethicone_5. |
| popPK | Sakanaka_2004 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |
| PGx | Salem_2014 | not_relevant | 0 | 0 | The paper analyzes the pharmacogenetics of efavirenz, not cyclomethicone_5. |
| popPK | Salman_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of azithromycin, not cyclomethicone_5. |
| popPK | Sang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin in broilers, not cyclomethicone_5. |
| PGx | Santarpia_2016 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics in lung cancer, but does not mention cyclomethicone_5 or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Santos_2024 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of rivaroxaban, not cyclomethicone_5. |
| popPK | Savic_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of voxelotor, not cyclomethicone_5. |
| PGx | Schlede_1985 | not_relevant | 0 | 0 | The paper studies the metabolism of benzo(a)pyrene in rats and is unrelated to cyclomethicone_5 or its PK/PD parameters. |
| popPK | Schmidt_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicology study regarding baseline toxicity in algae and does not contain pharmacokinetic data for cyclomethicone_5. |
| popPK | Schmidt_2018 | irrelevant | 0 | 0 | The paper studies algal toxicity and chemical activity of various compounds, not the pharmacokinetics of cyclomethicone_5. |
| popPK | Schouten_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of DNDI-0690 in mice, not cyclomethicone_5. |
| PGx | Seng_2014 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on midazolam, not cyclomethicone_5. |
| PGx | Shilbayeh_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the PK parameter (plasma levels) of risperidone, not cyclomethicone_5. |
| popPK | Sierosławska_2010 | irrelevant | 0 | 0 | The paper describes the toxicity of cyanobacterial blooms in aquatic organisms (Daphnia, Tetrahymena) and contains no data on cyclomethicone_5 or its pharmacokinetics. |
| popPK | Simeon_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of linezolid for tuberculosis, not cyclomethicone_5. |
| PGx | Sindrup_1993 | not_relevant | 0 | 0 | The study focuses on the pharmacokinetics of citalopram, not cyclomethicone_5. |
| popPK | Skinner_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rifabutin, not cyclomethicone_5. |
| popPK | Smeets_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for midazolam and its metabolites, not for cyclomethicone_5. |
| PGx | Smeets_2022 | not_relevant | 0 | 0 | The paper reports on Midazolam, not cyclomethicone_5, and focuses on inflammation (IL-6) as a covariate rather than genetic variants. |
| popPK | Smekal_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of beta-lactam antibiotics (cefotaxime, piperacillin-tazobactam, meropenem) in ICU patients and does not contain any data for cyclomethicone_5. |
| popPK | Smith_1993 | irrelevant | 0 | 0 | The paper studies the biological activity of calcitonin gene-related peptide (CGRP) fragments, not the pharmacokinetics of cyclomethicone_5. |
| popPK | Solans_2025 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of levofloxacin, not cyclomethicone_5. |
| popPK | Somogyi_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for florfenicol in pigs, not for cyclomethicone_5. |
| popPK | Sridharan_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for acetaminophen and its metabolites, not cyclomethicone_5. |
| PGx | Stocco_2015 | not_relevant | 0 | 0 | The paper discusses thiopurine and aminosalicylates, not cyclomethicone_5. |
| popPK | Sukhram_2026 | irrelevant | 0 | 0 | The paper is a scoping review of ketamine in diabetes and does not report pharmacokinetic parameters for cyclomethicone_5. |
| PGx | Sun_2017 | not_relevant | 0 | 0 | The paper studies dexlansoprazole, not cyclomethicone_5. |
| PGx | Sundell_2020 | not_relevant | 0 | 0 | The study focuses on ethambutol pharmacogenetics, not cyclomethicone_5. |
| PGx | Sundell_2022 | not_relevant | 0 | 0 | The paper studies Isoniazid and Rifampin, not cyclomethicone_5. |
| PGx | Szkutnik-Fiedler_2024 | not_relevant | 0 | 0 | The paper discusses a drug-drug interaction involving Olaparib and Regorafenib, not cyclomethicone_5, and reports pharmacokinetic changes rather than pharmacogenomic effects. |
| PGx | Takahashi_2026 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomic effects on asciminib, not cyclomethicone_5. |
| popPK | Tamura_2023 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for remdesivir and its metabolite GS-441524, not for cyclomethicone_5. |
| popPK | Tang_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin in neonates, not cyclomethicone_5. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | no_text gate: only 142 chars of text extracted (&lt; 400) |
| popPK | Taubert_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for finafloxacin, not cyclomethicone_5. |
| PGx | Thomas_2026 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of NAT2 on isoniazid, not cyclomethicone_5. |
| popPK | Thy_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meropenem, not cyclomethicone_5. |
| popPK | Tian_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of shuanghuanglian and azithromycin, not cyclomethicone_5. |
| PGx | Tlaye_2025 | not_relevant | 0 | 0 | The paper studies aspirin pharmacogenomics, not cyclomethicone_5. |
| popPK | Tohda_2021 | irrelevant | 0 | 0 | The paper describes an electrophysiological study of Hochuekkito constituents on serotonin receptors in Xenopus oocytes and does not involve cyclomethicone_5 or pharmacokinetic parameters. |
| popPK | Tsai_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of asarone in rabbits, which is a completely different drug from cyclomethicone_5. |
| popPK | Tsuji_2013 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of linezolid, not cyclomethicone_5. |
| popPK | Turon_2025 | irrelevant | 0 | 0 | The paper is a methodological framework for malaria and tuberculosis pharmacogenetics and does not study cyclomethicone_5 or report any pharmacokinetic parameters for it. |
| popPK | Vallejo_1999 | irrelevant | 0 | 0 | The paper concerns the stabilization of industrial heavy metal residues using cement and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Varela-González-Aller_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fludarabine, not cyclomethicone_5. |
| popPK | Verougstraete_2021 | irrelevant | 0 | 0 | The paper discusses a different drug (brorphine) and does not report pharmacokinetic parameters for cyclomethicone_5. |
| popPK | Vorontsova_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for misoprostol acid (MPA), which is an active metabolite of misoprostol, not for cyclomethicone_5. |
| popPK | Waaijers_2013 | irrelevant | 0 | 0 | The paper investigates the toxicity of flame retardants in Daphnia magna and does not involve the drug cyclomethicone_5 or pharmacokinetic modeling. |
| popPK | Wada_2023 | irrelevant | 0 | 0 | The paper reports population PK parameters for sparsentan, not cyclomethicone_5. |
| PGx | Wada_2023 | not_relevant | 0 | 0 | The paper studies sparsentan, not cyclomethicone_5. |
| popPK | Wang_2003 | irrelevant | 0 | 0 | The paper describes an analytical method for determining methionine adenosyltransferase activity in HL-60 cells and contains no pharmacokinetic data or parameters for cyclomethicone_5. |
| PGx | Wang_2014 | not_relevant | 0 | 0 | The paper investigates sirolimus, not cyclomethicone_5. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ethanamizuril in chickens, not for cyclomethicone_5. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper investigates the in vitro metabolism of harmaline to harmine, which is unrelated to the pharmacokinetics of cyclomethicone_5. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meropenem, not cyclomethicone_5. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of tulathromycin, not cyclomethicone_5. |
| popPK | Wang_2024_3 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fluconazole, not cyclomethicone_5. |
| popPK | Wang_2024_4 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Saxagliptin, not cyclomethicone_5. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and exposure-response of aripiprazole, not cyclomethicone_5. |
| PGx | Wang_2025_2 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on dabrafenib, not cyclomethicone_5. |
| PGx | Wei_2022 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of mycophenolate mofetil, not cyclomethicone_5. |
| popPK | Weston_2012 | irrelevant | 0 | 0 | no_text gate: only 61 chars of text extracted (&lt; 400) |
| popPK | Wieber_1975 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketamine, not cyclomethicone_5. |
| PGx | Wu_2017 | not_relevant | 0 | 0 | The paper studies the metabolism and cytotoxicity of triclosan, not cyclomethicone_5. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin, not cyclomethicone_5. |
| popPK | Xajil-Ramos_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not cyclomethicone_5. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The paper is a review of magnesium sulfate pharmacokinetics and is unrelated to cyclomethicone_5. |
| PGx | Xia_2026_2 | not_relevant | 0 | 0 | The paper studies trimethoprim metabolism and CYP2C9, not cyclomethicone_5. |
| popPK | Xiao_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tiamulin in chickens, not cyclomethicone_5. |
| popPK | Xiao_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of olanzapine, not cyclomethicone_5. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The paper studies triterpenoids from a plant and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin, not cyclomethicone_5. |
| PGx | Xu_2024 | not_relevant | 0 | 0 | The drug of interest (cyclomethicone_5) is not the subject of the study, which focuses on nirmatrelvir/ritonavir and its interactions in renal transplant recipients. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Enrofloxacin in largemouth bass, not cyclomethicone_5. |
| PGx | Xue_2011 | not_relevant | 0 | 0 | The paper reports pharmacogenetic effects for tacrolimus, not for cyclomethicone_5. |
| PGx | Xue_2025 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of tamoxifen/endoxifen, not cyclomethicone_5. |
| popPK | Yamasaki_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of aripiprazole, not cyclomethicone_5. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of dasatinib in children with acute myeloid leukemia, not cyclomethicone_5. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of apatinib, not cyclomethicone_5. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for apatinib, not cyclomethicone_5. |
| popPK | Yang_2023_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of linezolid, not cyclomethicone_5. |
| PGx | Yang_2024 | not_relevant | 0 | 0 | The paper investigates lamotrigine, not cyclomethicone_5. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of polymyxin B, not cyclomethicone_5. |
| PGx | Ye_2022 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of CYP2D6 variants on fluvoxamine, not cyclomethicone_5. |
| PGx | Ye_2024 | not_relevant | 0 | 0 | The paper discusses tofacitinib metabolism and does not mention cyclomethicone_5. |
| popPK | Yedidi_2013 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Ying_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of neohesperidin, luteolin, and nobiletin from Quzhou Fructus Aurantii in rats, and does not involve cyclomethicone_5. |
| popPK | Yoon_2024 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of bepotastine, not cyclomethicone_5. |
| popPK | Yu_2004 | irrelevant | 0 | 0 | The paper is a review of bioanalytical methods for antisense oligonucleotides and does not contain pharmacokinetic data for cyclomethicone_5. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sarafloxacin, not cyclomethicone_5. |
| popPK | Zajicek_1991 | irrelevant | 0 | 0 | The paper describes renal cell renewal kinetics in rats using tritiated thymidine and does not mention cyclomethicone_5 or its pharmacokinetics. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of valproic acid, not cyclomethicone_5. |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | The paper is a phytochemical study on flavonoids from plants, unrelated to the pharmacokinetics of cyclomethicone_5. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper investigates dopamine receptor-mediated colonic motility in rats and does not contain pharmacokinetic data for cyclomethicone_5. |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper studies Warfarin, not cyclomethicone_5. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tulathromycin, not cyclomethicone_5. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for cefepime, not cyclomethicone_5. |
| PGx | Zhao_2023 | not_relevant | 0 | 0 | The paper studies voriconazole, not cyclomethicone_5. |
| PGx | Zhao_2024 | not_relevant | 0 | 0 | The paper focuses on lamotrigine pharmacogenomics, whereas the query specifically asks about cyclomethicone_5. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper investigates plant virology and phase separation mechanisms, containing no pharmacokinetic data for cyclomethicone_5. |
| popPK | Zheng_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of azithromycin, not cyclomethicone_5. |
| popPK | Zhi_2018 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for cefathiamidine, not cyclomethicone_5. |
| PGx | Zhou_2018 | not_relevant | 0 | 0 | The paper studies the pharmacogenomic interaction of breviscapine with midazolam via CYP3A5, but does not mention or test for cyclomethicone_5. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of tigecycline, not cyclomethicone_5. |
| popPK | Zhu_2001 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for streptomycin, not cyclomethicone_5. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of Perilla Folium in rats, not cyclomethicone_5. |
| popPK | Zuideveld_2002 | irrelevant | 0 | 0 | no_text gate: only 129 chars of text extracted (&lt; 400) |
| popPK | Zyryanov_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for meropenem, not cyclomethicone_5. |
| popPK | dUscio_1995 | irrelevant | 0 | 0 | The study focuses on the immunopharmacodynamics of cyclosporine, not the pharmacokinetics of cyclomethicone_5. |
| popPK | da_2016 | irrelevant | 0 | 0 | The paper investigates the antidiarrheal activity of a plant extract (Croton grewioides) and contains no pharmacokinetic data for cyclomethicone_5. |
| popPK | de_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cefepime, not for cyclomethicone_5. |
| PGx | de_2025 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of fluoxetine, not cyclomethicone. |
| PGx | van_1989 | not_relevant | 0 | 0 | The paper discusses bacterial glucose metabolism and has no relevance to pharmacogenomics or cyclomethicone. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amlodipine, not cyclomethicone_5. |
| popPK | van_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for procizumab, not cyclomethicone_5. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclomethicone_5%5D&amp;body=Drug%3A%20cyclomethicone_5%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cyclomethicone_5%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
