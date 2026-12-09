<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Menthol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Menthol_Shulman2022_reference&quot;,&quot;label&quot;:&quot;Shulman_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_menthol/Menthol_Shulman2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Menthol

- **generic name:** Menthol
- **T3DB:** [T3D3224](http://www.t3db.ca/toxins/T3D3224) · **DrugBank:** [DB00825](https://go.drugbank.com/drugs/DB00825) · **PubChem:** [CID 16666](https://pubchem.ncbi.nlm.nih.gov/compound/16666)
- **groups:** approved, investigational

## About

Menthol is an alcohol produced from mint oils or prepared synthetically. Menthol is a covalent organic compound made synthetically or obtained from peppermint or other mint oils. It is a waxy, crystalline substance, clear or white in color, which is solid at room temperature and melts slightly above. …

- **Category:** Drug, Household Toxin, Food Toxin, Natural Toxin, Plant Toxin
- **Route of exposure:** oral, inhalation, dermal, eye exposure.
- **Sources and uses:** Menthol has local anesthetic and counterirritant qualities, and it is widely used to relieve minor throat irritation. Menthol is also used to prepare menthyl esters to emphasize floral notes (especially rose). …
- **Mechanism of toxicity:** Menthol acts as a weak Kappa Opioid Receptor Agonist.
- **Health effects:** Death from respiratory failure can result in cases of severe poisoning. Persons with pre-existing skin disorders or eye problems or impaired respiratory function may be more susceptible to the effects of the substance. …
- **Acute toxicity:** ORAL: Acute: 2900 mg/kg [Rat], 3100 mg/kg [Mouse]
DERMAL: Acute: 5001 mg/kg [Rabbit] 
LD50: 10001 mg/kg (oral, rat)
- **Detected in:** blood

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3224">T3DB T3D3224</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2216-51-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:15409">ChEBI 15409</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| menthol | parent | 156.269 | C10H20O | PubChem | [16666](https://pubchem.ncbi.nlm.nih.gov/compound/16666) | Kearns_2015, Nolen_1994, Shulman_2022 |

## Start here

> **Shulman_2022_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> children ages 7-12 years with functional abdominal pain, n = 30. [Run it in the simulator](drugs/toxin_menthol/Menthol_Shulman2022_reference.md?tab=Simulation) · [record](drugs/toxin_menthol/Menthol_Shulman2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Shulman_2022_reference](drugs/toxin_menthol/Menthol_Shulman2022_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Shulman RJ et al., Randomised trial: Peppermint oil (menth…, British journal of clinical… (2022) | [10.1111/bcp.15076](https://doi.org/10.1111/bcp.15076) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Cmax (ng/mL per…</sub> | [Kearns_2015_reference](drugs/toxin_menthol/Menthol_Kearns2015_reference.md) | — | 1-compartment (no model) | 8 | Kearns GL et al., Systemic exposure to menthol following…, BMJ open (2015) | [10.1136/bmjopen-2015-008375](https://doi.org/10.1136/bmjopen-2015-008375) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Nolen_1994_reference](drugs/toxin_menthol/Menthol_Nolen1994_reference.md) | — | 1-compartment (no model) | 1 | Nolen HW et al., Menthol-beta-D-glucuronide: a potential…, Pharmaceutical research (1994) | [10.1023/a:1018950930134](https://doi.org/10.1023/a:1018950930134) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other organism</span> | [Kai_2021_growth_of_the_silkworm_Bombyx_mori](drugs/toxin_menthol/pd_Kai_2021_growth_of_the_silkworm_Bombyx_mori.md) | growth of the silkworm Bombyx mori ← menthol · inhibition effect | — | Kai ZP et al., Effects of fragrance compounds on growt…, PeerJ (2021) | [10.7717/peerj.11620](https://doi.org/10.7717/peerj.11620) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=menthol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CACNA1C (target), OPRK1 (target), TRPA1 (inducer), TRPA1 (inhibitor), TRPM8 (inducer), TRPV3 (inducer).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:46 | 39:06 | 1/2/0 | 1/0/0 | 0/0/0 | 531,009/38,424 | einfracz / qwen3.8-27b | 42 | 5/24 | 42/0 | 0 |

## Coverage

- **PubMed hits:** 212 matched, 155 returned
- **screened:** 9  ·  **relevant:** 9
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ellison_2025.pdf` | Ellison C et al., Utilizing metabolism-based structure-ac…, Regulatory toxicology and p… (2025) | popPK | 10 | [10.1016/j.yrtph.2025.105872](https://doi.org/10.1016/j.yrtph.2025.105872) | [40451455](https://pubmed.ncbi.nlm.nih.gov/40451455) | The paper reports quantitative toxicokinetic parameters (metabolism rates) for the metabolite DL-menthol and utilizes them in PBPK models for both human and rat species to determine internal exposure levels. |
| `Shulman_2022.pdf` | Shulman RJ et al., Randomised trial: Peppermint oil (menth…, British journal of clinical… (2022) | popPK | 10 | [10.1111/bcp.15076](https://doi.org/10.1111/bcp.15076) | [34528282](https://pubmed.ncbi.nlm.nih.gov/34528282) | The paper reports quantitative elimination half-life values for menthol (2.1, 3.5, and 4.6 hours) in human subjects, which are explicitly stated in the abstract. |
| `Shulman_2025.pdf` | Shulman RJ et al., Randomized trial: Peppermint oil (menth…, British journal of clinical… (2025) | popPK | 10 | [10.1002/bcp.70097](https://doi.org/10.1002/bcp.70097) | [40390282](https://pubmed.ncbi.nlm.nih.gov/40390282) | The paper reports human PK parameters (Cmax, Tmax, AUC, clearance, volume of distribution) for menthol, but the abstract provides only qualitative descriptions and fold-changes rather than the specific numeric values required for extraction. |
| `Martin_2004.pdf` | Martin D et al., Dermal absorption of camphor, menthol,…, Journal of clinical pharmac… (2004) | popPK | 9 | [10.1177/0091270004268409](https://doi.org/10.1177/0091270004268409) | [15342616](https://pubmed.ncbi.nlm.nih.gov/15342616) | The paper reports quantitative plasma concentrations (Cmax) and a terminal half-life (4.7 h) for menthol in humans following dermal application. |
| `Mascher_2002.pdf` | Mascher H et al., [Pharmacokinetics of carvone and mentho…, Wiener medizinische Wochens… (2002) | popPK | 9 | [10.1046/j.1563-258x.2002.02068.x](https://doi.org/10.1046/j.1563-258x.2002.02068.x) | [12244893](https://pubmed.ncbi.nlm.nih.gov/12244893) | The paper reports quantitative plasma pharmacokinetic parameters (Cmax, Tmax) for menthol in human volunteers, providing direct evidence of its absorption and disposition. |
| `Weerts_2018.pdf` | Weerts ZZRM et al., A Novel Ileocolonic Release Peppermint…, Advances in therapy (2018) | popPK | 8 | [10.1007/s12325-018-0802-1](https://doi.org/10.1007/s12325-018-0802-1) | [30284674](https://pubmed.ncbi.nlm.nih.gov/30284674) | The paper reports quantitative PK parameters (Tmax, Tlag, AUC) for menthol glucuronide, which reflects menthol disposition, in humans. |
| `Mascher_2001.pdf` | Mascher H et al., Pharmacokinetics of menthol and carvone…, Arzneimittel-Forschung (2001) | popPK | 7 | [10.1055/s-0031-1300064](https://doi.org/10.1055/s-0031-1300064) | [11455677](https://pubmed.ncbi.nlm.nih.gov/11455677) | The paper reports quantitative plasma concentrations (Cmax) and time to maximum concentration (Tmax) for menthol in humans, allowing for qualitative kinetic characterization despite the absence of explicit clearance or half-life values. |
| `Valente_2015.pdf` | Valente A et al., The absorption and metabolism of a sing…, Food and chemical toxicolog… (2015) | popPK | 7 | [10.1016/j.fct.2015.09.018](https://doi.org/10.1016/j.fct.2015.09.018) | [26429629](https://pubmed.ncbi.nlm.nih.gov/26429629) | The paper studies the pharmacokinetics (absorption/metabolism) of menthol in humans, but the specific numeric kinetic parameters (Cmax, Tmax, half-life) are not present in the provided text, likely residing in tables or figures. |
| `Abobo_2012.pdf` | Abobo CV et al., Effect of menthol on nicotine pharmacok…, Nicotine & tobacco research… (2012) | popPK | 5 | [10.1093/ntr/ntr287](https://doi.org/10.1093/ntr/ntr287) | [22311961](https://pubmed.ncbi.nlm.nih.gov/22311961) | The study reports quantitative changes in nicotine pharmacokinetics (Cmax, AUC) in the presence of menthol, indicating altered kinetics, but does not report specific toxicokinetic parameters (half-life, clearance, etc.) for menthol itself. |
| `Nolen_1994.pdf` | Nolen HW et al., Menthol-beta-D-glucuronide: a potential…, Pharmaceutical research (1994) | popPK | 5 | [10.1023/a:1018950930134](https://doi.org/10.1023/a:1018950930134) | [7899232](https://pubmed.ncbi.nlm.nih.gov/7899232) | The paper reports quantitative enzymatic hydrolysis rates (a metabolic rate parameter) for a menthol prodrug in rat and human samples, but lacks standard absorption or elimination kinetic parameters for menthol itself. |
| `Gan_2016.pdf` | Gan WQ et al., Association Between Overall and Menthol…, Headache (2016) | pd | 5 | [10.1111/head.12778](https://doi.org/10.1111/head.12778) | [26926358](https://www.ncbi.nlm.nih.gov/pubmed/26926358) | metadata signals extractable PD data (exposure-response) |
| `Ahijevych_2002.pdf` | Ahijevych KL et al., Factors influencing cotinine half-life…, Nicotine & tobacco research… (2002) | pgx | 8 | [10.1080/1462220021000018452](https://doi.org/10.1080/1462220021000018452) | [12521401](https://www.ncbi.nlm.nih.gov/pubmed/12521401) | metadata signals extractable PGX data (CYP2A6, PK/PD-context) |
| `Dresser_2002.pdf` | Dresser GK et al., Evaluation of peppermint oil and ascorb…, Clinical pharmacology and t… (2002) | pgx | 7 | [10.1067/mcp.2002.126409](https://doi.org/10.1067/mcp.2002.126409) | [12235445](https://www.ncbi.nlm.nih.gov/pubmed/12235445) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Feng_2019.pdf` | Feng X et al., Pharmacokinetics behaviors of l-menthol…, Xenobiotica; the fate of fo… (2019) | pgx | 7 | [10.1080/00498254.2018.1537531](https://doi.org/10.1080/00498254.2018.1537531) | [30654691](https://www.ncbi.nlm.nih.gov/pubmed/30654691) | metadata signals extractable PGX data (CYP450, PK/PD-context) |
| `Gelal_2003.pdf` | Gelal A et al., Influence of menthol on caffeine dispos…, European journal of clinica… (2003) | pgx | 7 | [10.1007/s00228-003-0631-1](https://doi.org/10.1007/s00228-003-0631-1) | [12915954](https://www.ncbi.nlm.nih.gov/pubmed/12915954) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Hoshino_2014.pdf` | Hoshino M et al., Menthol reduces the anticoagulant effec…, European journal of pharmac… (2014) | pgx | 7 | [10.1016/j.ejps.2014.02.011](https://doi.org/10.1016/j.ejps.2014.02.011) | [24594507](https://www.ncbi.nlm.nih.gov/pubmed/24594507) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Seo_2008.pdf` | Seo KA et al., The monoterpenoids citral and geraniol…, Chemico-biological interact… (2008) | pgx | 7 | [10.1016/j.cbi.2008.06.003](https://doi.org/10.1016/j.cbi.2008.06.003) | [18611395](https://www.ncbi.nlm.nih.gov/pubmed/18611395) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |

<sub>queue written 2026-12-07 23:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abraham_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Ahijevych_1999 | not_relevant | 2 | 0 | The paper mentions a difference in cotinine levels (a PK parameter of nicotine, not menthol) between menthol and nonmenthol smokers but does not report a pharmacogenomic effect (gene variant) driving this difference for the drug menthol. |
| PGx | Ahijevych_2002 | not_relevant | 2 | 5 | The study examines cotinine (a nicotine metabolite) half-life and mentions menthol smoking preference as a covariate, but it does not report pharmacokinetic parameters for menthol itself, nor does it establish a genotype effect on menthol pharmacokinetics. |
| PGx | Allenby_2016 | not_relevant | 0 | 0 | The paper focuses on the nicotine metabolite ratio (NMR) for smoking cessation treatment and only mentions menthol exposure as a confounding factor for nicotine metabolism, rather than reporting pharmacogenomic effects on the PK/PD of menthol itself. |
| popPK | Alsharari_2015 | irrelevant | 0 | 0 | The paper reports the pharmacokinetic parameters (AUC, clearance) of nicotine, not menthol, with menthol acting as a modulator or co-exposure. |
| popPK | Azagba_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bai_2025 | irrelevant | 0 | 0 | The study focuses on the transdermal delivery of ketoprofen, where menthol is used solely as a permeation enhancer/co-exposure rather than the subject substance, and no kinetic parameters for menthol itself are reported. |
| popPK | Barkin_2013 | irrelevant | 0 | 0 | The paper is a general review of topical analgesics that mentions menthol only as part of a drug class, without reporting any specific quantitative toxicokinetic parameters for menthol. |
| popPK | Baumlin_2023 | irrelevant | 0 | 0 | The study measures effects on mucociliary clearance (ciliary beat frequency, mucus production) in cell cultures, which are functional/toxicological endpoints rather than pharmacokinetic or toxicokinetic parameters like half-life or clearance rates. |
| PGx | Bhasker_2000 | not_relevant | 2 | 0 | The study reports that there were no statistically significant inter-genotypic differences in menthol glucuronidation rates, indicating no pharmacogenomic effect on the PK parameter. |
| popPK | Brody_2013 | irrelevant | 0 | 0 | The study measures nicotinic acetylcholine receptor density (a pharmacodynamic biomarker) and does not report toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for menthol itself. |
| PGx | Brossard_2017 | not_relevant | 0 | 0 | The study focuses on nicotine pharmacokinetics, not the pharmacokinetics or pharmacodynamics of menthol, and does not investigate gene variants. |
| popPK | Calvo_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of berberine, while menthol is used solely as a co-exposure/permeation enhancer in the topical formulation. |
| popPK | Cao_2025 | relevant | 4 | 1 | The paper describes the tissue distribution of menthol in rats but the provided evidence contains no specific numeric kinetic parameters (concentrations, rates, or half-lives). |
| popPK | Chakraborty_2026 | irrelevant | 1 | 0 | The paper is a computational profiling and regulatory review of cooling agents that mentions menthol as a comparator/reference standard but does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for menthol. |
| popPK | Chumpitazi_2018 | irrelevant | 1 | 0 | The paper is a review of peppermint oil's physiological effects and clinical efficacy in functional disorders, with no quantitative toxicokinetic parameters (half-life, clearance, etc.) reported for menthol in the provided text. |
| popPK | Claus_2025 | irrelevant | 0 | 0 | The study measures nicotine pharmacokinetics to assess abuse liability, not the toxicokinetic parameters of menthol itself. |
| PGx | Coffman_1998 | not_relevant | 0 | 0 | The paper studies UGT2B7 isoforms (Y268/H268) and their catalytic rates for menthol in HK293 cells, but reports no clinical pharmacogenomic effect on PK or PD parameters in humans. |
| PGx | De-Oliveira_1999 | not_relevant | 0 | 0 | The paper investigates the in vitro inhibitory effects of menthol on CYP enzymes, not the effect of genetic variants on menthol's pharmacokinetics or pharmacodynamics. |
| popPK | Dhokchawle_2015 | irrelevant | 0 | 0 | The paper focuses on the synthesis and pharmacological evaluation of aceclofenac prodrugs where menthol is merely one of several co-components, without reporting specific quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients specific to the prodrug system) for menthol itself. |
| popPK | Di_2026 | irrelevant | 2 | 1 | The paper is a structure-activity relationship study on menthol derivatives (antimicrobials), not a toxicokinetic study; the single mention of "1% detectable in human plasma" is a qualitative reference to literature, not a reported kinetic parameter with numeric data from this study. |
| popPK | Dimova_2025 | irrelevant | 0 | 0 | The paper investigates nicotine pharmacokinetics and smoking topography, using menthol as a variable for exposure, but does not report kinetic parameters for menthol itself. |
| PGx | Dresser_2002 | not_relevant | 0 | 0 | The paper investigates the effect of menthol as a CYP3A4 inhibitor on the pharmacokinetics of felodipine, not how a gene variant changes the PK/PD of menthol itself. |
| popPK | Ebadollahi_2017 | irrelevant | 0 | 0 | The paper reports toxicity (LC50) of essential oils on aphids and contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for menthol. |
| popPK | Ellison_2025 | relevant | 10 | 4 | The paper reports quantitative toxicokinetic parameters (metabolism rates) for the metabolite DL-menthol and utilizes them in PBPK models for both human and rat species to determine internal exposure levels. |
| popPK | Eom_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of nicotine and its metabolites, and menthol is studied only as a co-exposure or modulator of nicotine's effects without reporting kinetic parameters for menthol itself. |
| popPK | Fan_2015 | irrelevant | 0 | 0 | Menthol is used only as a component of the mobile phase in the analytical method for studying ginkgolide K; no kinetic parameters for menthol are reported. |
| popPK | Farrelly_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fayed_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters (absorptive clearance) for lopinavir, with menthol acting solely as a co-crystal former/permeation enhancer for lopinavir, not as the subject substance for toxicokinetic profiling. |
| PGx | Feng_2019 | not_relevant | 0 | 0 | The study describes pharmacokinetics in an animal model but reports no human data or genetic variants affecting the drug's PK/PD parameters. |
| popPK | Figueiredo_2022 | irrelevant | 0 | 0 | The paper reports formulation characterization and acaricidal efficacy (mortality/LC50) in ticks, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for menthol. |
| popPK | Fischer_2015 | irrelevant | 0 | 0 | Menthol is used solely as a flavoring agent in a buprenorphine formulation and no kinetic parameters for menthol itself are reported. |
| popPK | Gan_2016 | irrelevant | 0 | 0 | This is an epidemiological study examining the association between smoking and headache outcomes, containing no toxicokinetic parameters for menthol. |
| popPK | Gaworski_1997 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Gelal_2003 | not_relevant | 0 | 0 | The study investigates the drug-drug interaction between menthol and caffeine, not a pharmacogenomic effect (gene variant impact) on menthol's PK/PD. |
| popPK | Gelal_2005 | irrelevant | 0 | 0 | The study investigates the effect of menthol on the pharmacokinetics of felodipine, and no kinetic parameters for menthol itself are reported. |
| popPK | Goldenson_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nicotine, while menthol appears only as a flavoring agent or comparator product and no kinetic data for menthol itself are provided. |
| PGx | Green_1997 | not_relevant | 0 | 0 | The paper investigates UGT2B9 enzymatic activity in vitro, including enantioselective glucuronidation of menthol, but does not report human genetic variation or pharmacogenomic effects on PK/PD parameters. |
| popPK | Grigoleit_2005 | irrelevant | 2 | 0 | The paper is a pharmacological overview/review that mentions qualitative absorption/elimination routes and metabolites in rats but provides no specific quantitative kinetic parameters (half-lives, clearance, rate constants) in the evidence. |
| PGx | Hoshino_2014 | not_relevant | 0 | 1 | The paper describes the general pharmacokinetic interaction between menthol and warfarin via CYP2C induction, but does not investigate how specific gene variants or genotypes affect the response to menthol. |
| popPK | Hoshino_2015 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for triazolam and phenytoin to assess CYP induction by menthol, but does not report the absorption, distribution, or elimination kinetics of menthol itself. |
| popPK | Hsu_2026 | irrelevant | 0 | 0 | The study measures hydration, performance, and general metabolic markers (like lactate) in response to ingesting a menthol-supplemented drink, but does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficient, etc.) for menthol itself. |
| popPK | Huang_2025 | relevant | 4 | 0 | Menthol is a subject of the pharmacokinetic study, but no numeric kinetic parameters are provided in the text. |
| PGx | Ishii_2012 | not_relevant | 0 | 0 | The paper investigates the effect of dietary monoterpenoid alcohols (inhibitors) on the PK of morphine, not the effect of a genetic variant on the PK/PD of menthol. |
| popPK | Jackson_2023 | irrelevant | 1 | 0 | The paper describes a manufacturing method for cigarettes and mentions a qualitative confirmation of dose-related urinary levels, but it does not report any specific quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for menthol. |
| popPK | Jiang_2014 | irrelevant | 0 | 0 | The paper focuses on the percutaneous absorption of indomethacin using M-HEP as an enhancer, with menthol (L-menthol) serving only as a comparator for safety/reversibility, providing no quantitative kinetic parameters for menthol itself. |
| popPK | Kanobe_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nicotine, not menthol; menthol is only a flavor variant of the tobacco product. |
| PGx | Kanobe_2024 | not_relevant | 0 | 0 | The study compares abuse liability and nicotine pharmacokinetics in menthol vs. non-menthol smokers but does not report a pharmacogenomic effect (gene variant/genotype) on PK/PD parameters of menthol. |
| popPK | Kaur_2018 | irrelevant | 0 | 0 | The paper is a review of toxicity mechanisms and biomarkers for flavoring chemicals and does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for menthol. |
| popPK | Kaur_2026 | irrelevant | 0 | 0 | The paper is a network pharmacology and molecular docking study using Menthol only as one of many screened compounds for target prediction, containing no quantitative toxicokinetic parameters for menthol itself. |
| popPK | Klyachkina_2015 | irrelevant | 0 | 0 | The paper discusses menthol only as a volatile metabolite/contributor to the mechanism of action of a cough syrup, without reporting any quantitative toxicokinetic parameters for menthol itself. |
| popPK | Kobayashi_1994 | irrelevant | 0 | 0 | The paper reports kinetic parameters (diffusion coefficients, partitioning) for drug substrates (morphine, atenolol, etc.) while using menthol as a co-exposure/permeation enhancer, rather than measuring the toxicokinetics of menthol itself. |
| popPK | Kobayashi_1996 | irrelevant | 0 | 0 | The paper reports kinetic parameters for nicardipine hydrochloride, using menthol only as a penetration enhancer (co-exposure) rather than as the subject substance. |
| popPK | Kozlovich_2019 | irrelevant | 3 | 2 | The paper reports in vitro enzyme kinetics (Vmax/Km implied via inhibition assays) for menthol glucuronidation, but these are mechanistic in vitro parameters rather than in vivo toxicokinetic parameters (half-life, clearance, partition coefficients) requested, and no specific numeric values are provided in the text. |
| popPK | Krishnan_2024 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on neuroprotection and does not report any quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for menthol. |
| popPK | Li_2006 | irrelevant | 0 | 0 | The study reports kinetic parameters for propofol, using menthol only as a co-administered substance to test its effect on propofol metabolism, rather than measuring menthol's own toxicokinetics. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper focuses on a nanoparticle drug delivery system where menthol acts as a phase-change gating material, and the pharmacokinetic parameters reported are for the nanoparticle carrier and doxorubicin, not for the kinetics of menthol itself. |
| popPK | Lin_2016 | irrelevant | 0 | 0 | Menthol is used solely as a penetration enhancer for lansoprazole, and no kinetic parameters for menthol itself are reported. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | Menthol is used solely as an extraction solvent component for cinnamon bioactives, with no toxicokinetic parameters for menthol itself reported. |
| popPK | Maffei_2001 | irrelevant | 0 | 0 | The paper studies the effect of menthol on plant membrane potentials in cucumber seedlings, which is not toxicokinetic data for humans or animals. |
| popPK | Marchand_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nicotine, not menthol; menthol is mentioned only as a covariate or product attribute affecting nicotine kinetics. |
| popPK | Martin_2016 | irrelevant | 0 | 0 | The paper is an exposure and gene expression study where menthol is mentioned only as a characteristic of the cigarette brand (CC arm), with no kinetic parameters for menthol reported. |
| popPK | McDermott_2023 | irrelevant | 0 | 0 | The paper reports nicotine pharmacokinetics (Cmax, AUC) and subjective effects from a heated tobacco product, with menthol serving only as a flavor variant; no kinetic parameters for menthol itself are reported. |
| PGx | McDermott_2023 | not_relevant | 0 | 0 | The study assesses nicotine pharmacokinetics, not menthol, and does not involve pharmacogenomic variables. |
| popPK | Meurs_2026 | relevant | 4 | 0 | The study reports qualitative washout kinetics and retention duration (up to 32 min) for menthol-containing e-liquid, but provides no specific numeric rate constants, half-lives, or concentration values in the provided evidence. |
| popPK | Morton_1995 | irrelevant | 0 | 0 | The paper is a clinical case series regarding contact sensitivity and symptoms, containing no toxicokinetic parameters. |
| popPK | Nagai_2015 | irrelevant | 0 | 0 | The paper reports the pharmacokinetic parameters of the probe drug midazolam, not menthol, which is only used as an inducer. |
| PGx | Nagai_2019 | not_relevant | 1 | 5 | The study investigates a drug-drug interaction (menthol affecting CYP3A4 and subsequent toxicity of paclitaxel/vincristine) in a cell line, rather than a pharmacogenomic effect of a genetic variant on the PK/PD of menthol itself. |
| popPK | Narishetty_2004 | irrelevant | 0 | 0 | The paper investigates the effect of menthol as a permeation enhancer on the transdermal delivery of zidovudine, so the kinetic parameters (flux, activation energy) belong to zidovudine, not menthol. |
| popPK | Nishihara_2024 | irrelevant | 0 | 0 | The study focuses on nicotine pharmacokinetics and HPHC exposure in smokers, with no specific kinetic parameters reported for menthol as the subject substance. |
| popPK | Obata_1990 | irrelevant | 0 | 0 | Menthol is used as a penetration enhancer for diclofenac sodium, not as the subject substance for toxicokinetic parameter extraction. |
| popPK | Okuyemi_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for bupropion, with menthol serving only as a comparator condition in cigarette type rather than the subject substance. |
| popPK | Olawuyi_2025 | irrelevant | 0 | 0 | The paper focuses on the physicochemical characterization and gas-phase microstructure of a menthol-ibuprofen deep eutectic solvent, reporting no quantitative toxicokinetic parameters. |
| popPK | Pan_2016 | irrelevant | 0 | 0 | Menthol is used solely as a penetration enhancer for other compounds, and no pharmacokinetic parameters (e.g., half-life, clearance) for menthol itself are reported. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The paper is a systematic review discussing the role of menthol in tobacco addiction without reporting any quantitative toxicokinetic parameters for menthol. |
| PGx | Park_2016 | not_relevant | 0 | 0 | This is a systematic review on the vulnerability of women to smoking and does not report a specific pharmacogenomic effect on a PK or PD parameter for menthol. |
| popPK | Pietrusiak_2026 | irrelevant | 0 | 0 | The paper focuses on the phytotoxicity and physicochemical properties of ionic liquids containing menthol-derived cations, not on the toxicokinetic parameters of the substance menthol itself. |
| popPK | Pár_1984 | irrelevant | 2 | 0 | The study investigates the effect of cyanidanol-3 on hepatic enzymes using menthol only as a probe substrate for glucuronidation, and no numeric kinetic parameters for menthol are provided in the evidence. |
| popPK | Ribeiro_2005 | irrelevant | 2 | 0 | The study uses menthol solely as a tracer for gluconeogenesis and reports metabolite yields/amounts, but does not report specific kinetic rate constants, half-lives, or partition coefficients required for toxicokinetic modeling. |
| popPK | Richie_1997 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of NNK (4-(methylnitrosamino)-1-(3-pyridyl)-1-butanone) and its metabolites, using menthol only as a co-exposure in a rat experiment to rule out confounding factors, without reporting any kinetic parameters for menthol itself. |
| popPK | Rieder_2025 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of nicotine, with menthol appearing only as a product variant (co-exposure/comparator) and no kinetic parameters for menthol itself are reported. |
| PGx | Romero_2014 | not_relevant | 0 | 0 | The study evaluates the antiparasitic efficacy of menthol in an animal model and does not investigate the impact of gene variants on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Rose_2024 | irrelevant | 0 | 0 | The paper is a behavioral study on smoking reduction using ENDS where menthol is only a flavor variant, containing no toxicokinetic parameters for menthol. |
| popPK | Saptarini_2026 | irrelevant | 0 | 0 | The paper studies moringa oil phytosterols and mentions menthol only as an excipient in a hair tonic formulation without providing any kinetic parameters for menthol. |
| popPK | Schneider_2001 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of nicotine, and menthol is only mentioned as a minor component (1 mg) of the inhaler formulation without any kinetic parameters provided for it. |
| PGx | Seo_2008 | not_relevant | 0 | 0 | The paper reports in vitro CYP2B6 inhibition by monoterpenoids (including menthol) but does not report pharmacogenomic effects (gene variants/genotypes) on PK/PD parameters. |
| popPK | Shojaei_1999 | irrelevant | 0 | 0 | The study measures the permeation kinetics of dideoxycytidine (ddC) with menthol as a permeation enhancer, not the toxicokinetic parameters of menthol itself. |
| popPK | Shulman_2025 | relevant | 10 | 2 | The paper reports human PK parameters (Cmax, Tmax, AUC, clearance, volume of distribution) for menthol, but the abstract provides only qualitative descriptions and fold-changes rather than the specific numeric values required for extraction. |
| popPK | Simon_1991 | irrelevant | 0 | 0 | The paper reports electrophysiological thresholds and transport inhibition (Isc) for chemoreception, not quantitative toxicokinetic parameters (half-life, clearance, partition coefficients for disposition, etc.) for menthol. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The paper reports lethality concentrations (LC50) for ticks, which is a toxicodynamic efficacy endpoint, not a toxicokinetic parameter (such as half-life, clearance, or partition coefficient) for menthol. |
| popPK | Stiles_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nicotine, not menthol; menthol is present only as a flavoring agent in the cigarettes and electronic cigarettes. |
| popPK | Valente_2015 | relevant | 7 | 2 | The paper studies the pharmacokinetics (absorption/metabolism) of menthol in humans, but the specific numeric kinetic parameters (Cmax, Tmax, half-life) are not present in the provided text, likely residing in tables or figures. |
| popPK | Vezekenyi_1983 | irrelevant | 0 | 0 | Menthol is used as a probe substrate to measure hepatic enzyme induction by flumecinol, not as the subject substance for kinetic characterization. |
| popPK | Villegas-Serna_2024 | irrelevant | 0 | 0 | The paper is a narrative review focused on the ergogenic and thermal perceptual effects of menthol in exercise, reporting no quantitative toxicokinetic parameters such as clearance, half-life, or partition coefficients. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The study investigates the permeation of scutellarin using menthol only as a permeation enhancer/comparator, not as the subject substance for kinetic parameter determination. |
| PGx | Xian_2026 | not_relevant | 0 | 0 | The paper uses menthol in computational docking and MD simulations but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Xu_2011 | irrelevant | 2 | 0 | The abstract reports only Cmax and Tmax for menthol, which are not listed as qualifying kinetic parameters (no half-life, clearance, or rate constants are explicitly present in the provided text). |
| popPK | Yadav_2018 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory and anti-inflammatory mechanisms of menthol in alveolar macrophages, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper uses menthol as a component of a hydrogel delivery matrix for DHA and does not report any quantitative toxicokinetic parameters for menthol itself. |
| popPK | Yu_2013 | irrelevant | 0 | 0 | Menthol is used solely as a penetration enhancer for alpha-asarone, and no toxicokinetic parameters for menthol itself are reported. |
| PGx | Yuorieva_2026 | not_relevant | 0 | 0 | This paper reports on the salt tolerance of transgenic peppermint plants (Mentha x piperita), not the pharmacokinetics or pharmacodynamics of the menthol molecule in humans or animal models. |
| popPK | Zafar_2010 | irrelevant | 0 | 0 | The paper investigates the transdermal permeation of labetalol hydrochloride, using menthol only as a penetration enhancer rather than as the subject substance for kinetic parameter extraction. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper focuses on the kinetic parameters (permeation, AUC) of NSAIDs (ibuprofen, flurbiprofen, naproxen) where menthol acts solely as a permeation enhancer, not as the subject substance for toxicokinetic characterization. |
| popPK | Zhang_2025 | irrelevant | 2 | 2 | This is a review article that summarizes the structure-activity relationships and pharmacological effects of menthol, but it does not report its own original quantitative toxicokinetic parameters, only citing general values or mechanisms from other studies. |
| popPK | dos_2008 | irrelevant | 0 | 0 | The paper investigates the effect of menthol on spin label dynamics and partitioning in stratum corneum and lipid vesicles, but does not report kinetic parameters (half-life, clearance, rate constants) for the disposition of menthol itself. |
| popPK | unknown_2022 | irrelevant | 0 | 0 | no_text gate: only 158 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmenthol%5D&amp;body=Drug%3A%20menthol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_menthol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 23:37 UTC</sub>
