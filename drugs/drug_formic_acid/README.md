<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Formic acid&quot;}]"></div>

# Formic acid

- **generic name:** Formic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01942](https://go.drugbank.com/drugs/DB01942) · **PubChem:** [CID 284](https://pubchem.ncbi.nlm.nih.gov/compound/284)
- **molar mass:** 46.0254 g/mol (CH2O2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Formic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 12:56 | 39:58 | 0/0/0 | 0/0/0 | 0/0/0 | 1,411,744/79,250 | einfracz / qwen3.8-27b | 44 | 35/9 | 44/0 | 0 |

## Coverage

- **PubMed hits:** 2070 matched, 313 returned
- **screened:** 44  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_29 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sokoro_2008.pdf` | Sokoro AA et al., Formate pharmacokinetics during formate…, Metabolism: clinical and ex… (2008) | popPK | 10 | [10.1016/j.metabol.2008.02.006](https://doi.org/10.1016/j.metabol.2008.02.006) | [18555832](https://pubmed.ncbi.nlm.nih.gov/18555832) | The study reports quantitative non-compartmental pharmacokinetic parameters (AUC, clearance, half-life, volume of distribution) for formate (the conjugate of formic acid) in swine. |
| `Anders_2016.pdf` | Anders NM et al., Simultaneous quantitative determination…, Journal of chromatography.… (2016) | pd | 5 | [10.1016/j.jchromb.2016.03.029](https://doi.org/10.1016/j.jchromb.2016.03.029) | [27082761](https://www.ncbi.nlm.nih.gov/pubmed/27082761) | metadata signals extractable PD data (exposure-response) |
| `Erwin_2018.pdf` | Erwin T et al., A non-radioactive in vitro CaMKII activ…, Journal of pharmacological… (2018) | pd | 5 | [10.1016/j.vascn.2018.05.004](https://doi.org/10.1016/j.vascn.2018.05.004) | [29803814](https://www.ncbi.nlm.nih.gov/pubmed/29803814) | metadata signals extractable PD data (IC50) |
| `Ippolito_2018.pdf` | Ippolito MM et al., Semi-quantitative measurement of the an…, Journal of pharmaceutical a… (2018) | pd | 5 | [10.1016/j.jpba.2018.04.002](https://doi.org/10.1016/j.jpba.2018.04.002) | [29655094](https://www.ncbi.nlm.nih.gov/pubmed/29655094) | metadata signals extractable PD data (PK-PD) |
| `LeBouf_2017.pdf` | LeBouf RF et al., Air and Surface Sampling Method for Ass…, Annals of work exposures an… (2017) | pd | 5 | [10.1093/annweh/wxx037](https://doi.org/10.1093/annweh/wxx037) | [28927165](https://www.ncbi.nlm.nih.gov/pubmed/28927165) | metadata signals extractable PD data (exposure-response) |
| `Mishra_2024.pdf` | Mishra A et al., Simultaneous determination of amphoteri…, Journal of chromatography.… (2024) | pd | 5 | [10.1016/j.jchromb.2023.123960](https://doi.org/10.1016/j.jchromb.2023.123960) | [38217969](https://www.ncbi.nlm.nih.gov/pubmed/38217969) | metadata signals extractable PD data (PK-PD) |
| `Narayanasamy_2019.pdf` | Narayanasamy S et al., An alternating polarity switching assay…, Journal of chromatography.… (2019) | pd | 5 | [10.1016/j.jchromb.2019.04.044](https://doi.org/10.1016/j.jchromb.2019.04.044) | [31030106](https://www.ncbi.nlm.nih.gov/pubmed/31030106) | metadata signals extractable PD data (PK/PD) |
| `Zhang_2015.pdf` | Zhang Y et al., [Determination of six C-Glycoside flavo…, Zhongguo Zhong yao za zhi =… (2015) | pd | 5 |  | [26281595](https://www.ncbi.nlm.nih.gov/pubmed/26281595) | metadata signals extractable PD data (IC50) |
| `Arisht_2020.pdf` | Arisht SN et al., Dose-response analysis of toxic effect…, Ecotoxicology and environme… (2020) | pd | 4 | [10.1016/j.ecoenv.2020.110991](https://doi.org/10.1016/j.ecoenv.2020.110991) | [32888602](https://www.ncbi.nlm.nih.gov/pubmed/32888602) | metadata signals extractable PD data (EC50) |
| `Cheah_2014.pdf` | Cheah SE et al., Development and validation of a liquid…, Journal of pharmaceutical a… (2014) | pd | 4 | [10.1016/j.jpba.2014.01.015](https://doi.org/10.1016/j.jpba.2014.01.015) | [24530981](https://www.ncbi.nlm.nih.gov/pubmed/24530981) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Himanen_2012.pdf` | Himanen M et al., Phytotoxicity of low-weight carboxylic…, Chemosphere (2012) | pd | 4 | [10.1016/j.chemosphere.2012.02.058](https://doi.org/10.1016/j.chemosphere.2012.02.058) | [22440635](https://www.ncbi.nlm.nih.gov/pubmed/22440635) | metadata signals extractable PD data (EC50) |
| `MacKintosh_1995.pdf` | MacKintosh RW et al., The cyanobacterial toxin microcystin bi…, FEBS letters (1995) | pd | 4 | [10.1016/0014-5793(95)00888-g](https://doi.org/10.1016/0014-5793(95)00888-g) | [7556599](https://www.ncbi.nlm.nih.gov/pubmed/7556599) | metadata signals extractable PD data (IC50) |
| `Mine_2011.pdf` | Mine S et al., Effect of organic acids on shrimp patho…, Current microbiology (2011) | pd | 4 | [10.1007/s00284-011-9932-2](https://doi.org/10.1007/s00284-011-9932-2) | [21479932](https://www.ncbi.nlm.nih.gov/pubmed/21479932) | metadata signals extractable PD data (EC50) |
| `Park_2026.pdf` | Park CS et al., Site-specific N-glycosylation differenc…, Journal of pharmaceutical a… (2026) | pd | 4 | [10.1016/j.jpba.2026.117662](https://doi.org/10.1016/j.jpba.2026.117662) | [42475804](https://www.ncbi.nlm.nih.gov/pubmed/42475804) | metadata signals extractable PD data (EC50) |
| `Smith_2007.pdf` | Smith D et al., Analytical approaches to determine cyto…, Journal of chromatography.… (2007) | pd | 4 | [10.1016/j.jchromb.2006.12.024](https://doi.org/10.1016/j.jchromb.2006.12.024) | [17270503](https://www.ncbi.nlm.nih.gov/pubmed/17270503) | metadata signals extractable PD data (IC50) |
| `Bae_2014.pdf` | Bae SH et al., Simultaneous determination of metoprolo…, Journal of separation scien… (2014) | pgx | 8 | [10.1002/jssc.201301353](https://doi.org/10.1002/jssc.201301353) | [24648255](https://www.ncbi.nlm.nih.gov/pubmed/24648255) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Di_2006.pdf` | Di Pietro G et al., Chiral evaluation of fluvastatin in hum…, Journal of chromatography.… (2006) | pgx | 8 | [10.1016/j.jchromb.2006.01.007](https://doi.org/10.1016/j.jchromb.2006.01.007) | [16480934](https://www.ncbi.nlm.nih.gov/pubmed/16480934) | metadata signals extractable PGX data (CYP2C9*1, PK/PD-context) |
| `Xia_2018.pdf` | Xia B et al., UHPLC-MS/MS method for determination of…, Journal of pharmaceutical a… (2018) | pgx | 8 | [10.1016/j.jpba.2018.07.033](https://doi.org/10.1016/j.jpba.2018.07.033) | [30130726](https://www.ncbi.nlm.nih.gov/pubmed/30130726) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Xia_2021.pdf` | Xia Y et al., Determination of atomoxetine levels in…, Analytical methods : advanc… (2021) | pgx | 8 | [10.1039/d1ay00521a](https://doi.org/10.1039/d1ay00521a) | [33998618](https://www.ncbi.nlm.nih.gov/pubmed/33998618) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Agu_2021.pdf` | Agu L et al., Simultaneous quantification of vincrist…, Journal of pharmaceutical a… (2021) | pgx | 7 | [10.1016/j.jpba.2021.114143](https://doi.org/10.1016/j.jpba.2021.114143) | [34111732](https://www.ncbi.nlm.nih.gov/pubmed/34111732) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Danielak_2019.pdf` | Danielak D et al., Development of an LC-MS/MS method for s…, Journal of chromatography.… (2019) | pgx | 7 | [10.1016/j.jchromb.2018.12.018](https://doi.org/10.1016/j.jchromb.2018.12.018) | [30580183](https://www.ncbi.nlm.nih.gov/pubmed/30580183) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Gröer_2013.pdf` | Gröer C et al., LC-MS/MS-based quantification of clinic…, Journal of pharmaceutical a… (2013) | pgx | 7 | [10.1016/j.jpba.2013.07.031](https://doi.org/10.1016/j.jpba.2013.07.031) | [23973632](https://www.ncbi.nlm.nih.gov/pubmed/23973632) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Moreira_2020.pdf` | Moreira FL et al., Determination of raltegravir and ralteg…, Journal of pharmaceutical a… (2020) | pgx | 7 | [10.1016/j.jpba.2019.112838](https://doi.org/10.1016/j.jpba.2019.112838) | [31525573](https://www.ncbi.nlm.nih.gov/pubmed/31525573) | metadata signals extractable PGX data (UGT1A1, PK/PD-context) |
| `Tan_2017.pdf` | Tan B et al., Simultaneous determination of glipizide…, Journal of pharmaceutical a… (2017) | pgx | 7 | [10.1016/j.jpba.2017.03.005](https://doi.org/10.1016/j.jpba.2017.03.005) | [28284082](https://www.ncbi.nlm.nih.gov/pubmed/28284082) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Wang_2016.pdf` | Wang W et al., A Role for P-Glycoprotein in Clearance…, Current Alzheimer research (2016) | pgx | 7 | [10.2174/1567205013666160314151012](https://doi.org/10.2174/1567205013666160314151012) | [26971931](https://www.ncbi.nlm.nih.gov/pubmed/26971931) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Wenzel_2021.pdf` | Wenzel C et al., Mass spectrometry-based targeted proteo…, Journal of chromatography.… (2021) | pgx | 7 | [10.1016/j.jchromb.2021.122891](https://doi.org/10.1016/j.jchromb.2021.122891) | [34390906](https://www.ncbi.nlm.nih.gov/pubmed/34390906) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Zhang_2022.pdf` | Zhang T et al., Quantitation of Diclofenac, Tolbutamide…, Journal of analytical metho… (2022) | pgx | 7 | [10.1155/2022/1900037](https://doi.org/10.1155/2022/1900037) | [35309717](https://www.ncbi.nlm.nih.gov/pubmed/35309717) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Kammerer_2004.pdf` | Kammerer B et al., Determination of (R)- and (S)-phenproco…, Rapid communications in mas… (2004) | pgx | 5 | [10.1002/rcm.1354](https://doi.org/10.1002/rcm.1354) | [14966853](https://www.ncbi.nlm.nih.gov/pubmed/14966853) | metadata signals extractable PGX data (CYP2C9) |
| `Prommas_2017.pdf` | Prommas S et al., Development and Validation of Voriconaz…, Journal of clinical laborat… (2017) | pgx | 5 | [10.1002/jcla.22011](https://doi.org/10.1002/jcla.22011) | [27337994](https://www.ncbi.nlm.nih.gov/pubmed/27337994) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-12-15 12:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Agu_2021 | not_relevant | 0 | 0 | The paper describes an analytical method for quantifying vincristine and its metabolite; formic acid is used as a reagent in the extraction process, not as the drug of interest for pharmacogenomic analysis. |
| PGx | Al-Ghobashy_2016 | not_relevant | 0 | 0 | The paper focuses on the development of an LC-MS/MS assay for methotrexate and 6-mercaptopurine, not formic acid, and does not report pharmacogenomic effects on formic acid PK/PD. |
| popPK | Al_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for naloxone, not formic acid (which is only mentioned as a component of the HPLC mobile phase). |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dolutegravir, not formic acid. |
| popPK | Alrahahleh_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of vancomycin in neonates, not formic acid. |
| popPK | Anders_2016 | irrelevant | 0 | 0 | The paper describes an analytical method for DNA methylation and formic acid is only used as a mobile phase component, not as the subject drug. |
| popPK | Arisht_2020 | irrelevant | 0 | 0 | The paper studies the toxic effects of formic acid on bacteria (microbial density/EC50), not the pharmacokinetics of formic acid in a host organism. |
| PGx | Bae_2014 | not_relevant | 0 | 0 | The paper focuses on metoprolol and CYP2D6, not formic acid. |
| popPK | Ballal_1988 | irrelevant | 0 | 0 | The study investigates the renal handling of 5-nitrofuran compounds (FNT and HMN), not formic acid. |
| popPK | Bardhi_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ampicillin in foals, not for formic acid. |
| PGx | Bennetto-Hood_2014 | not_relevant | 0 | 0 | The paper describes an analytical method for dolutegravir and does not report any pharmacogenomic effects on formic acid. |
| popPK | Bharate_2014 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological activity of 4-arylquinoline-2-carboxylates, using formic acid only as a chemical reagent/catalyst, not as a subject drug for pharmacokinetic study. |
| popPK | Boulanger_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for trimethoprim and sulfonamides (sulfadiazine, sulfamethoxazole, sulfadimethoxine) in pigs, not for formic acid. |
| popPK | Brazdauskas_2016 | irrelevant | 0 | 0 | no_text gate: only 156 chars of text extracted (&lt; 400) |
| PGx | Bu_2000 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP screening where formic acid is used as a reagent, not as a drug subject to pharmacogenomic analysis. |
| PGx | Bu_2001 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP2C19 inhibition screening where formic acid is used as a quenching agent, not as the drug of interest for pharmacogenomic analysis. |
| PGx | Bu_2001_2 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP2D6 inhibition screening where formic acid is used as a reagent to terminate incubations, not as the drug of interest for pharmacogenomic analysis. |
| PGx | Bu_2001_3 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP1A2 inhibition screening where formic acid is used as a reagent to terminate incubations, not as a drug subject to pharmacogenomic analysis. |
| PGx | Busch_2018 | not_relevant | 0 | 0 | The paper describes an analytical method for quantifying CYP and UGT activity using formic acid as a mobile phase component, not a pharmacogenomic study of formic acid as a drug. |
| popPK | Cao_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of citalopram, using formic acid only as a mobile phase component in the LC-MS/MS method. |
| popPK | Cao_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of SN-38 (a metabolite of irinotecan) in rats, not formic acid. |
| popPK | Cao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganoderic acid A, not formic acid (which is only used as a mobile phase component). |
| popPK | Carreño_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of enoxaparin, not formic acid. |
| popPK | Cervantes-Díaz_2026 | irrelevant | 0 | 0 | The paper focuses on the chiral resolution and ecotoxicology of the herbicide profoxydim, where formic acid is used only as a mobile phase additive in HPLC, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of mifepristone, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for remimazolam, not formic acid. |
| popPK | Cho_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alverine and its metabolites in mice, not formic acid (which is only used as a reagent). |
| PGx | Christner_2019 | not_relevant | 0 | 0 | The paper describes an analytical method for paclitaxel and does not report pharmacogenomic effects on formic acid. |
| PGx | Corona_2010 | not_relevant | 0 | 0 | The paper describes an analytical method for irinotecan and mentions formic acid only as a mobile phase component, not as the drug of interest. |
| popPK | Cox_2018 | irrelevant | 0 | 0 | The paper describes an analytical method for hydromorphone, where formic acid is used only as a mobile phase component, not as the subject drug. |
| popPK | Cox_2021 | irrelevant | 0 | 0 | The study is a bioanalytical method validation for ponazuril, where formic acid is used only as a mobile phase component, not as the subject drug. |
| PGx | Danielak_2019 | not_relevant | 0 | 0 | The paper describes an LC-MS/MS method for ticagrelor and atorvastatin; formic acid is only a mobile phase component, and no pharmacogenomic effects are reported. |
| PGx | De_2012 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP probe metabolites and uses formic acid only as a mobile phase component, not as the drug of interest. |
| PGx | Di_2006 | not_relevant | 0 | 0 | The paper reports the pharmacokinetics of fluvastatin, not formic acid, and formic acid is only used as a mobile phase additive. |
| PGx | Dong_2017 | not_relevant | 0 | 0 | The paper describes a UPLC-MS/MS method for a recombinant hirudin derivative and does not report any pharmacogenomic effects on formic acid. |
| popPK | Fang_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of docetaxel nanoparticles, not formic acid. |
| popPK | Foong_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lidocaine and its metabolites, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Gao_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of azelnidipine, and formic acid is only mentioned as a component of the mobile phase. |
| popPK | Girondi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clindamycin, not formic acid, which is only used as a mobile phase component in the analytical method. |
| PGx | Grangeon_2017 | not_relevant | 0 | 0 | The paper describes an analytical method for CYP450 phenotyping using probe drugs; formic acid is used only as a mobile phase additive in the LC-MS/MS method, not as the drug of interest for pharmacogenomic analysis. |
| PGx | Gröer_2013 | not_relevant | 0 | 0 | The paper describes the quantification of intestinal transporter proteins and uses formic acid only as a mobile phase component in LC-MS/MS, not as the drug of interest. |
| popPK | Guillaume_1987 | irrelevant | 0 | 0 | The paper discusses formic acid only as a metabolite in the pathogenesis of methanol poisoning and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for formic acid itself. |
| popPK | Haginaka_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cephaloglycin, and formic acid (specifically benzoyl formic acid) is only mentioned as a minor metabolite of the subject drug, not as the subject of the PK analysis. |
| popPK | Hallock_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of caffeine, not formic acid. |
| PGx | Hautajärvi_2018 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring cholesterol oxidation products and does not report pharmacogenomic effects on the PK/PD of formic acid. |
| popPK | He_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of swertianolin, not formic acid (which is only used as a mobile phase component). |
| popPK | Heise_2021 | irrelevant | 0 | 0 | The paper describes a chemical synthesis and cytotoxicity screening of triterpenoids, using formic acid as a reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Helfer_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lansoprazole, not formic acid. |
| popPK | Hernández-Pineda_2020 | irrelevant | 0 | 0 | The paper describes a UPLC-MS/MS method for quantifying antiretroviral drugs (lamivudine, zidovudine, lopinavir, ritonavir) in HIV patients, where formic acid is used only as a reagent for sample preparation and mobile phase, not as the subject drug. |
| popPK | Himanen_2012 | irrelevant | 0 | 0 | The paper reports phytotoxicity (EC50) data for formic acid in plants, not pharmacokinetic parameters. |
| popPK | Hovda_2005 | irrelevant | 2 | 2 | The study focuses on methanol pharmacokinetics, reporting only a single half-life value for formate (a metabolite) without a full compartmental model or clearance/volume parameters for formic acid as the primary subject. |
| popPK | Hu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of neferine, not formic acid, which is only used as a mobile phase component. |
| popPK | Huang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bufadienolides in mice, and formic acid is only mentioned as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isoscoparin in mice, where formic acid is used only as a mobile phase component, not as the subject drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for colistin sulfate, not formic acid (which is only mentioned as a component of the mobile phase in the analytical method). |
| popPK | Huang_2026_2 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug tiapride, not formic acid (which is only mentioned as a component of the mobile phase in the analytical method). |
| popPK | Huynh_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the HIV broadly neutralizing antibody VRC07-523LS, not for formic acid. |
| popPK | Jiang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Maxing Shigan decoction components (e.g., ephedrine, liquiritin) in rats, and formic acid is only mentioned as a mobile phase component, not as the subject drug. |
| popPK | Jo_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bakuchicin, not formic acid, which is only mentioned as a component of the mobile phase. |
| popPK | Joshi_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin in rats, where formic acid is used only as a mobile phase component in the HPLC method, not as the subject drug. |
| popPK | Ju_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of baicalin and chlorogenic acid, using formic acid only as a mobile phase component in the analytical method. |
| popPK | Kaczur_2018 | irrelevant | 0 | 0 | The paper describes the electrochemical synthesis of formic acid from CO2, not its pharmacokinetics. |
| PGx | Kammerer_2004 | not_relevant | 0 | 0 | The paper describes an analytical method for phenprocoumon and mentions formic acid only as a component of the mobile phase, not as the drug of interest. |
| popPK | Kandhare_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a fenugreek seed extract (SFSE-G), not formic acid, which is only mentioned as a component of the HPLC mobile phase. |
| PGx | Kandoussi_2016 | not_relevant | 0 | 0 | The paper describes an LC-MS/MS method for quantifying asunaprevir and does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Kapetanakou_2014 | irrelevant | 0 | 0 | The study is a food science investigation into the preservation of pork meat using alcoholic beverage vapors, not a pharmacokinetic study of formic acid. |
| popPK | Khan_2013 | irrelevant | 0 | 0 | The study focuses on melatonin pharmacokinetics/analysis, and formic acid is only used as a mobile phase component in the LC-MS/MS method. |
| popPK | Kiesel_2022 | irrelevant | 0 | 0 | The paper describes a bioanalytical method for elimusertib, where formic acid is used only as a mobile phase component, not as the subject drug. |
| popPK | Koubek_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of NSC 161128, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Kozlov_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dabigatran, and formic acid is only mentioned as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Le_2025 | irrelevant | 0 | 0 | The study is a bioanalytical method validation for niraparib, and formic acid is only used as a mobile phase component, not as the subject drug. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of moxifloxacin, not formic acid. |
| popPK | Li_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of talinolol, not formic acid (which is only used as a mobile phase component). |
| popPK | Li_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of curcumin and its derivatives in mice, not formic acid. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of palonosetron, not formic acid (which is only used as a mobile phase component). |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isovitexin, not formic acid (which is only used as a mobile phase component). |
| popPK | Li_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperine and docetaxel, where formic acid is only used as a mobile phase component in the LC/MS/MS method, not as the subject drug. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ten specific constituents of Sanjie Zhentong Capsule (e.g., peimine, ginsenosides) in rats, and formic acid is only mentioned as a component of the mobile phase, not as the subject drug. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gelsenicine in mice, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Li_2019_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginsenoside Rk1, not formic acid (which is only used as a mobile phase component). |
| popPK | Li_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the RAF inhibitor LXH254, not formic acid (which is only used as a mobile phase component). |
| popPK | Li_2022_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tazemetostat, and formic acid is only mentioned as a component of the mobile phase in the UPLC-MS/MS method. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Caraway isomers (psoralen, bavachin, etc.) in dogs, and formic acid is only mentioned as a component of the mobile phase. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of nirmatrelvir and ritonavir, not formic acid (which is only mentioned as a reagent in the assay method). |
| popPK | Liao_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pseudoprotodioscin, not formic acid (which is only used as a mobile phase component). |
| popPK | Lin_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tetrahydropalmatine (THP), not formic acid, which is only used as a mobile phase component. |
| popPK | Lindeke_1976 | irrelevant | 0 | 0 | The paper describes the chemical synthesis of labeled choline and acetylcholine using formic acid as a reagent, not the pharmacokinetics of formic acid itself. |
| PGx | Lindeke_1976 | not_relevant | 0 | 0 | The paper describes the chemical synthesis of deuterium-labeled compounds for use as tracers in pharmacokinetic studies, but it does not report any pharmacogenomic effects or genetic variants influencing the PK/PD of formic acid. |
| popPK | Liu_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dextrorphan (a metabolite of dextromethorphan), not formic acid, which is only used as a mobile phase component. |
| popPK | Liu_2013 | irrelevant | 0 | 0 | The study focuses on allopurinol and its metabolite oxypurinol, not formic acid (which is only used as a buffer component in the mobile phase). |
| popPK | Liu_2017_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Gly-MCA (glycine-β-muricholic acid), not formic acid, which is only used as a mobile phase component. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ipatasertib in dogs, and formic acid is only mentioned as a component of the mobile phase in the LC-MS/MS method. |
| popPK | Liu_2022_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of penindolone, and formic acid is only mentioned as a component of the mobile phase in the analytical method. |
| popPK | Lu_2019 | irrelevant | 0 | 0 | Formic acid is used only as a mobile phase component in the LC-MS method, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lv_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6,7-dimethylesculetin and geniposide, with formic acid used only as a mobile phase component in the HPLC method. |
| popPK | Lv_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of curdione in Rhizoma Curcumae, not formic acid. |
| popPK | Lv_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Ebracteolatain A, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Lv_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for delafloxacin, not formic acid (which is only mentioned as a component of the LC-MS mobile phase). |
| popPK | Ma_2014 | irrelevant | 0 | 0 | The study focuses on the in vitro glucuronidation kinetics of bilirubin, and formic acid is only used as a mobile phase component in the HPLC method, not as the subject drug. |
| popPK | Ma_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alkaloids (lycodoline, etc.) from Lycopodii Herba, not formic acid, which is only used as a mobile phase component. |
| popPK | Ma_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quercitrin in rats, not formic acid (which is only used as a reagent in the sample preparation). |
| popPK | Magiera_2014 | irrelevant | 0 | 0 | Formic acid is used as a mobile phase component in the analytical method, not as the subject drug for pharmacokinetic analysis. |
| popPK | Magnas_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of elexacaftor, tezacaftor, and ivacaftor, not formic acid. |
| popPK | Magréault_2019 | irrelevant | 0 | 0 | The paper describes a UPLC-MS/MS assay for seven antibiotics, and formic acid is only mentioned as a mobile phase component, not as the subject drug. |
| PGx | Maher_2016 | not_relevant | 0 | 0 | The paper describes a UPLC-MS/MS method for erlotinib and tamoxifen and studies drug-drug interactions, not pharmacogenomic effects on formic acid. |
| PGx | Maher_2017 | not_relevant | 0 | 0 | The paper describes a UPLC-MS/MS method for tyrosine kinase inhibitors and apigenin, where formic acid is used only as a mobile phase additive, and it does not report pharmacogenomic effects on formic acid PK/PD. |
| PGx | Maher_2019 | not_relevant | 0 | 0 | The paper studies a beverage-drug interaction (iced tea) on sorafenib PK, not a pharmacogenomic effect on formic acid. |
| popPK | Mao_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of alkaloids from Rhizoma Corydalis Decumbentis, and formic acid is only used as a mobile phase component in the LC-MS/MS method. |
| popPK | McCann_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for diazepam, not formic acid. |
| popPK | McMurray_2002 | irrelevant | 0 | 0 | The paper focuses on methanol clearance and treatment, mentioning formic acid only as a toxic metabolite to be prevented, without providing PK parameters for formic acid itself. |
| popPK | Medina-Aymerich_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for alfentanil, not formic acid. |
| popPK | Meredith_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ofloxacin, and formic acid is only mentioned as a component of the mobile phase in the LC-MS/MS method. |
| popPK | Mi_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug H002 in rats, where formic acid is used only as a mobile phase component in the LC-MS/MS method, not as the subject drug. |
| popPK | Miao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 4,5-dimethoxycanthin-6-one, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Miesel_1995 | irrelevant | 0 | 0 | The paper studies the anti-HIV activity of superoxide dismutase and does not report pharmacokinetic parameters for formic acid. |
| popPK | Mine_2011 | irrelevant | 0 | 0 | The study investigates the antimicrobial effects of formic acid on bacteria (Vibrio harveyi) in vitro, not its pharmacokinetics. |
| popPK | Mishra_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amphotericin B, tobramycin, and vancomycin in rabbits, with formic acid used only as a mobile phase component in the LC-MS/MS method. |
| popPK | Moola_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tolvaptan, not formic acid, which is only used as a mobile phase component. |
| PGx | Moreira_2020 | not_relevant | 0 | 0 | The paper describes a method for analyzing raltegravir and its metabolite, not formic acid, and does not report pharmacogenomic effects on formic acid PK/PD. |
| popPK | Mulubwa_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of terizidone, and formic acid is only mentioned as a component of the mobile phase in the HPLC method. |
| popPK | Musijowski_2014 | irrelevant | 0 | 0 | The paper describes an analytical method for sunitinib, where formic acid is used only as a mobile phase component, not as the subject drug. |
| popPK | Narayanasamy_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oxycodone and topiramate in rats, with formic acid used only as a mobile phase component. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for levofloxacin, not formic acid (which is only mentioned as a component of the mobile phase in the analytical method). |
| popPK | Nieddu_2014 | irrelevant | 0 | 0 | The study focuses on gabapentin residues in eggs, and formic acid is only mentioned as a mobile phase component in the LC-MS/MS method, not as the subject drug for PK analysis. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor and its metabolite GFT1007, not formic acid. |
| popPK | Oomori_1989 | irrelevant | 0 | 0 | The study focuses on fluoride clearance and bacterial acid production (including formic acid) in dental plaque, not the pharmacokinetics of formic acid as a drug. |
| PGx | Palace_2021 | not_relevant | 0 | 0 | The paper investigates the bactericidal activity of formic acid against Neisseria gonorrhoeae and does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of mesupron, and formic acid is only mentioned as a component of the mobile phase in the HPLC method. |
| popPK | Park_2026 | irrelevant | 0 | 0 | The paper is a structural biology study of HAPLN1 glycosylation where formic acid is used only as a reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Paul_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of perampanel, not formic acid, which is only used as a mobile phase component. |
| popPK | Paul_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of palbociclib, and formic acid is only mentioned as a component of the mobile phase in the analytical method. |
| popPK | Paulon_2026 | irrelevant | 0 | 0 | The paper is a microbiology study on yeast stress tolerance using formic acid as a stressor, not a pharmacokinetic study of formic acid. |
| popPK | Peralta_2026 | irrelevant | 0 | 0 | The paper is a techno-economic analysis of electrochemical formic acid production, not a pharmacokinetic study. |
| popPK | Pigatto_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of etoposide, and formic acid is only used as a pH adjuster in the mobile phase. |
| PGx | Prommas_2017 | not_relevant | 0 | 0 | The paper describes an LC-MS/MS method for voriconazole where formic acid is used as a mobile phase component, not as the drug of interest. |
| popPK | Qiao_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for imipenem, not formic acid. |
| popPK | Qiu_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quinocetone in ducks, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Ramakrishna_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of agnuside in mice, where formic acid is used only as a mobile phase component in the LC-MS/MS method, not as the subject drug. |
| popPK | Ramesh_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperine, and formic acid is only mentioned as a component of the mobile phase. |
| popPK | Randell_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of furosemide, not formic acid. |
| popPK | Reséndiz-Galván_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for mycophenolic acid, not formic acid (which is only used as a mobile phase component). |
| PGx | Retmana_2023 | not_relevant | 0 | 0 | The paper describes a PK method for sotorasib in mice and does not report pharmacogenomic effects on formic acid. |
| popPK | Reynoso-Cereceda_2024 | irrelevant | 0 | 0 | The paper studies E. coli fermentation and mentions formic acid only as a metabolic byproduct, not as a subject drug for pharmacokinetic analysis. |
| popPK | Rivera-Espinosa_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for buprenorphine, not formic acid (which is only mentioned as a reagent in the LC-MS/MS method). |
| popPK | Rodríguez-Báez_2026 | irrelevant | 0 | 0 | The paper is a scoping review of pharmacometric approaches in pediatrics and does not report specific pharmacokinetic parameters for formic acid. |
| PGx | Rohde_2017 | not_relevant | 0 | 0 | The paper describes biotechnological production of 2-hydroxyisobutyric acid using bacteria and does not involve human pharmacogenomics or pharmacokinetics of formic acid. |
| popPK | Shah_2010 | irrelevant | 0 | 0 | The study is a bioanalytical method validation for pregabalin, where formic acid is used only as a reagent in the mobile phase and extraction, not as the subject drug. |
| popPK | Shan_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 3,4-divanillyltetrahydrofuran, not formic acid, which is only used as a mobile phase component. |
| popPK | Shao_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tigecycline, and formic acid is only mentioned as a component of the mobile phase in the LC-MS/MS method. |
| popPK | Sharma_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adenosine in rats, and formic acid is only mentioned as a component of the mobile phase in the LC-MS/MS method. |
| popPK | Shen_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nine specific bioactive components (e.g., glycyrrhizic acid, ginsenosides) from Lizhong decoction, and formic acid is only mentioned as a mobile phase component, not as the subject drug. |
| popPK | Sheng_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of secoiridoid and flavonoid glycosides from Swertia pseudochinensis, not formic acid (which is only used as a mobile phase component). |
| PGx | Shu_2011 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring cyclophosphamide and does not report pharmacogenomic effects on formic acid. |
| PGx | Smith_2007 | not_relevant | 0 | 0 | The paper describes analytical methods for CYP450 inhibition assays and mentions formic acid only as a mobile phase component, not as a drug subject to pharmacogenomic analysis. |
| popPK | Smyth_2019 | irrelevant | 0 | 0 | The paper is a histologic study of horse temporomandibular joints where formic acid is used only as a decalcifying reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Song_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alkaloids in traditional Chinese medicine extracts, and formic acid is only used as a mobile phase component, not as the subject drug. |
| popPK | Song_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of anwuligan, not formic acid, which is only mentioned as a mobile phase component. |
| popPK | Sui_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vilazodone, and formic acid is only used as a mobile phase component in the LC-MS/MS method. |
| popPK | Sun_2017 | irrelevant | 0 | 0 | Formic acid is used only as a mobile phase component in the UPLC-MS/MS method, not as the subject drug for pharmacokinetic analysis. |
| PGx | Sun_2026 | not_relevant | 0 | 0 | The paper studies the metabolism of crepidatin, not formic acid, and does not report pharmacogenomic effects. |
| PGx | Tan_2017 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of glipizide, not formic acid, which is only used as a mobile phase component in the analytical method. |
| PGx | Tang_2020 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (antifungals) affecting fedratinib PK, not pharmacogenomic effects on formic acid. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of brimonidine, and formic acid is only mentioned as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Tao_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Dipsacus asper constituents (e.g., 4-caffeoylquinic acid) in rats, and formic acid is only mentioned as a component of the mobile phase in the UPLC-MS/MS method. |
| popPK | Thomas_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of etonogestrel, and formic acid is only used as a reagent in the mobile phase. |
| popPK | Thonemann_2019 | irrelevant | 0 | 0 | The paper is a life cycle assessment of electrochemical formic acid production, not a pharmacokinetic study. |
| popPK | Tian_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aspirin (and its metabolite salicylic acid) in rats, with formic acid used only as a mobile phase component in the analytical method. |
| popPK | Tian_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Panax notoginseng saponins and aspirin, with formic acid used only as a mobile phase component in the analytical method. |
| popPK | Tong_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of aminoglycosides (amikacin, gentamicin, tobramycin), not formic acid. |
| popPK | Ugare_2013 | irrelevant | 0 | 0 | The study analyzes the dissipation of plant growth regulators in grapes, and formic acid is only mentioned as a component of the extraction solvent, not as the subject drug. |
| PGx | Ulrich_2004 | not_relevant | 0 | 0 | The paper studies bacterial quorum sensing and mentions formic acid only as a metabolic substrate in a microarray, not as a drug subject to pharmacogenomic analysis. |
| popPK | Vicente_2016 | irrelevant | 0 | 0 | The paper describes an analytical method for iohexol, a contrast medium, and does not report pharmacokinetic parameters for formic acid. |
| popPK | Vidal_1992 | irrelevant | 0 | 0 | The paper describes an HPLC method for analyzing human serum albumin heterogeneity where formic acid is used as a solvent component, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wadhwa_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 4-hydroxyisoleucine, not formic acid (which is only used as a mobile phase component). |
| popPK | Waheed_2022 | irrelevant | 0 | 0 | The paper describes the biocompatibility and permeation efficiency of a hemodialysis membrane, not the pharmacokinetics of formic acid. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The paper investigates the chemical composition and biotoxicity of chlorobenzene photodegradation products, not the pharmacokinetics of formic acid. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of astilbin, not formic acid (which is only used as a mobile phase component). |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ten constituents of Shaoyao-Gancao-Decoction (e.g., paeoniflorin, glycyrrhizin) in rats, and formic acid is only mentioned as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of berberrubine, not formic acid, which is only mentioned as a mobile phase component. |
| popPK | Wang_2015_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Pachymic Acid, not formic acid, which is only used as a mobile phase component. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The paper investigates the role of P-glycoprotein in amyloid beta clearance, not the pharmacokinetics or pharmacodynamics of formic acid. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Erhuang decoction components (baicalin, liquiritin, etc.) in rats, and formic acid is only mentioned as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 14 bioactive compounds (isoflavonoids, flavonoids, alkaloids) from a traditional Chinese medicine decoction, and formic acid is only mentioned as a component of the mobile phase in the chromatography method, not as the subject drug. |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction study (CYP3A4 inhibitors) in rats, not a pharmacogenomic effect of a gene variant on formic acid. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of safinamide, and formic acid is only used as a mobile phase component in the analytical method. |
| popPK | Wassef_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefazolin, not formic acid. |
| popPK | Wen_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sec-O-glucosylhamaudol, not formic acid (which is only used as a mobile phase component). |
| popPK | Wen_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexamethasone, not formic acid. |
| PGx | Wenzel_2021 | not_relevant | 0 | 0 | The paper describes a proteomics method for quantifying drug metabolizing enzymes and does not report pharmacogenomic effects on the PK/PD of formic acid. |
| PGx | Wiechmann_2020 | not_relevant | 0 | 0 | The paper describes the biochemical mechanism of the Rnf complex in bacteria and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of formic acid. |
| popPK | Won_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ICG-001, not formic acid, which is only used as a mobile phase component. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of neotuberostemonine, not formic acid (which is only used as a mobile phase component). |
| popPK | Xi_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cligosiban in dogs, where formic acid is used only as a mobile phase component in the LC-MS/MS method, not as the subject drug. |
| PGx | Xia_2018 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on atorvastatin, not formic acid (which is used only as a mobile phase component). |
| PGx | Xia_2021 | not_relevant | 0 | 0 | The paper focuses on atomoxetine, not formic acid. |
| popPK | Xiao_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aconitine alkaloids in dogs, and formic acid is only mentioned as a component of the mobile phase in the chromatography method. |
| popPK | Xiao_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of SHR9146, not formic acid (which is only used as a mobile phase component). |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for caspofungin, not formic acid. |
| popPK | Yan-Yan_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginkgolides (Ginkgo biloba extract) in rats, not formic acid. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of linezolid, and formic acid is only used as a component of the HPLC mobile phase, not as the subject drug. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of anastrozole, not formic acid (which is only mentioned as a component of the mobile phase). |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for busulfan, not formic acid. |
| popPK | Yao_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of LHRH antagonists in rats, and formic acid is only mentioned as a component of the chromatographic mobile phase, not as the subject drug. |
| popPK | Yao_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of six glucocorticoids, and formic acid is only mentioned as a component of the mobile phase in the LC-MS/MS method. |
| popPK | Yeap_2014 | irrelevant | 0 | 0 | The paper describes an analytical method for levetiracetam and its metabolite, not formic acid (which is only used as a mobile phase component). |
| popPK | Yu_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for largazole thiol, not formic acid (which is only used as a mobile phase component). |
| popPK | Yu_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ulixertinib, not formic acid, which is only used as a mobile phase component. |
| popPK | Yu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of yunaconitine and indaconitine, not formic acid (which is only used as a mobile phase component). |
| popPK | Yun_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of naltrexone and its metabolite 6-beta-naltrexol, not formic acid (which is only mentioned as a component of the mobile phase buffer). |
| popPK | Zhang_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for loganin and morroniside, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of matrine, oxymatrine, and oxysophocarpine, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tripterine, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhang_2016_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amoxicillin, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of selenomethionine in rats, and formic acid is only mentioned as a component of the mobile phase for chromatography. |
| popPK | Zhang_2019_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fucoxanthinol, not formic acid (which is only mentioned as a mobile phase component). |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of formononetin-7-O-β-d-glucoside, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of astragaloside IV, not formic acid (which is only mentioned as a component of the mobile phase). |
| PGx | Zhang_2022_2 | not_relevant | 0 | 0 | The paper studies herb-drug interactions (Linderane inhibiting CYP2C9) affecting diclofenac, tolbutamide, and warfarin, not formic acid, and does not report pharmacogenomic effects. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nirmatrelvir, not formic acid. |
| popPK | Zhao_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of SYL930 and its metabolite, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of SYL930 in dogs, and formic acid is only mentioned as a component of the mobile phase, not as the subject drug. |
| PGx | Zhao_2023 | not_relevant | 0 | 0 | The paper describes an LC-MS/MS method for orelabrutinib and does not report any pharmacogenomic effects on formic acid. |
| popPK | Zheng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of protocatechuic acid, kaempferol biotin glucoside, and quercitrin, not formic acid (which is only used as a mobile phase component). |
| PGx | Zhou_2014 | not_relevant | 0 | 0 | The paper evaluates the effect of apatinib on CYP enzymes in rats using cocktail probes; it does not report pharmacogenomic effects on formic acid. |
| popPK | Zhu_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of baicalin and wogonoside, not formic acid (which is only used as a mobile phase component). |
| popPK | Zhu_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vindesine, and formic acid is only mentioned as a component of the mobile phase buffer. |
| popPK | Zuppa_2003 | irrelevant | 0 | 0 | The study is a method development paper for esmolol, and formic acid is only used as a reagent in the mobile phase, not as the subject drug. |
| PGx | de_2025 | not_relevant | 0 | 0 | The paper reports preclinical pharmacokinetics of LQFM020 in rats and does not investigate any gene variants or pharmacogenomic effects on formic acid or any other drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bformic_acid%5D&amp;body=Drug%3A%20formic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_formic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
