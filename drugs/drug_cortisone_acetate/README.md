<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cortisone acetate&quot;}]"></div>

# Cortisone acetate

- **generic name:** Cortisone acetate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01380](https://go.drugbank.com/drugs/DB01380) · **PubChem:** [CID 5745](https://pubchem.ncbi.nlm.nih.gov/compound/5745)
- **molar mass:** 402.4807 g/mol (C23H30O6) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Cortisone acetate was first isolate in 1935 and became more widely researched in 1949.[A226295] Since then, glucocorticoids such as cortisone acetate have been used to treat a number of inflammatory conditions such as endocrine, rheumatic, collagen, dermatologic, allergic, ophthalmic, respiratory, hematologic, neoplastic, edematous, and gastrointestinal diseases and disorders.[A226300,L13203]

Cortisone acetate was granted FDA approval on 13 June 1950.[L15107]

**Indication.** Cortisone acetate is indicated to treat a wide variety of endocrine, rheumatic, collagen, dermatologic, allergic, ophthalmic, respiratory, hematologic, neoplastic, edematous, and gastrointestinal diseases and disorders.[A226300,L13203]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01380">DrugBank DB01380</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A7** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Moreira_2011](drugs/drug_cortisone_acetate/pgx_Moreira_2011_CYP3A7_Q100.md) | Moreira RP et al., Pharmacogenetics of glucocorticoid repl…, Clinics (Sao Paulo, Brazil) (2011) | [10.1590/s1807-59322011000800009](https://doi.org/10.1590/s1807-59322011000800009) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cortisone_acetate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer/substrate, `SLCO1A2` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer/substrate, `SLCO1A2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inducer/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inducer/substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` inducer | DrugBank actor |
| metabolism | liver | `CYP3A4` inducer/substrate, `CYP3A5` inducer, `CYP3A7` metabolism | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/substrate, `CYP3A5` inducer | DrugBank actor |
| excretion | kidney | `ABCB1` inducer/substrate, `SLC22A8` substrate | DrugBank actor |
| excretion | liver | `ABCB1` inducer/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ANXA1 (inducer), ESRRA (modulator), ESRRB (modulator), ESRRG (modulator), NR3C1 (target), SERPINA6 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 23:03 | 4:12 | 0/0/0 | 0/0/0 | 0/0/1 | 146,801/8,752 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 95 matched, 57 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Falhammar_2013.pdf` | Falhammar H et al., Bone mineral density, bone markers, and…, European journal of endocri… (2013) | pgx | 5 | [10.1530/EJE-12-0865](https://doi.org/10.1530/EJE-12-0865) | [23211577](https://www.ncbi.nlm.nih.gov/pubmed/23211577) | metadata signals extractable PGX data (CYP21A2) |

<sub>queue written 2026-12-11 23:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | BLACKMORE_1957 | irrelevant | 0 | 0 | Cortisone acetate is used as a therapeutic agent to treat protein deficiency, but the paper reports renal/physiological outcomes (water diuresis, GFR) rather than the pharmacokinetic parameters (CL, V, etc.) of the drug itself. |
| popPK | Berry_1971 | irrelevant | 0 | 0 | The paper describes immunological and enzymatic host responses to poly I:poly C and endotoxin, with no population pharmacokinetic modeling or quantitative disposition parameters for cortisone acetate. |
| popPK | Beuschlein_2024 | irrelevant | 0 | 0 | This is a clinical guideline for the diagnosis and management of adrenal insufficiency, not a pharmacokinetic study reporting quantitative disposition parameters for cortisone acetate. |
| popPK | Boman_1975 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action (hepatic uptake of Triton) of cortisone acetate, not its own pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Bowles_1989 | irrelevant | 0 | 0 | This is an immunology study assessing bacterial clearance in mice, not a pharmacokinetic study of cortisone acetate. |
| popPK | Cole_1989 | irrelevant | 0 | 0 | The study is a microbiological investigation of Candida albicans infection in mice where cortisone acetate is used solely as an immunosuppressant to compromise the host's immune system, not as the subject of pharmacokinetic analysis. |
| PGx | Cole_1989 | not_relevant | 0 | 0 | The paper describes the use of cortisone acetate to immunocompromise mice for a fungal infection model, without analyzing any genetic variants or pharmacogenomic effects on the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Cole_1990 | irrelevant | 0 | 0 | Cortisone acetate is used only as an immunosuppressive agent in a murine infectious disease model, and no pharmacokinetic parameters are reported. |
| PGx | Cole_1990 | not_relevant | 0 | 0 | The paper describes a murine model of hepatic candidiasis where cortisone acetate is used to induce immunosuppression; it does not investigate pharmacogenomic effects on the PK or PD of cortisone acetate itself. |
| popPK | Cole_1990_2 | irrelevant | 0 | 0 | The paper describes an animal model for candidosis where cortisone acetate is used solely for immunocompromise, not for pharmacokinetic evaluation. |
| popPK | Colombo_2019 | irrelevant | 0 | 0 | The paper describes a clinical case series of adrenal insufficiency and therapeutic outcomes, reporting no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for cortisone acetate. |
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Cotter_1997 | irrelevant | 0 | 0 | The study uses cortisone acetate as an immunosuppressive agent to induce reactivation of Chlamydia infection in mice and does not report any pharmacokinetic parameters for the drug. |
| popPK | Dixon_1989 | irrelevant | 0 | 0 | The study uses cortisone acetate as an immunosuppressive agent to induce a disease model in mice and does not report pharmacokinetic parameters for the drug. |
| popPK | FAARVANG_1963 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Falcone_1999 | irrelevant | 0 | 0 | Cortisone acetate is only listed as a co-administered support medication; the study focuses on the PK of suramin, not cortisone. |
| PGx | Falhammar_2013 | not_relevant | 1 | 1 | The paper evaluates clinical outcomes (bone density, fractures) associated with CYP21A2 genotypes, not pharmacokinetic or pharmacodynamic parameters of cortisone acetate metabolism or response. |
| popPK | Freni_1994 | irrelevant | 0 | 0 | The study focuses on teratogenic dose-response modeling (cleft palate incidence) in mice rather than pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Frigerio_2023 | irrelevant | 0 | 0 | The study is a clinical comparison of treatment efficacy (metabolic/bone outcomes) and measures salivary cortisol AUC for exposure, but does not report quantitative PK parameters (CL, V, ka, t1/2) for cortisone acetate. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Gordon_1979 | irrelevant | 0 | 0 | The study measures plasma concentrations of acute-phase proteins (alpha 2 macroglobulin, haptoglobin, fibrinogen) in response to endotoxin and cortisone acetate, but does not report pharmacokinetic parameters (CL, V, t1/2) for cortisone acetate itself. |
| popPK | Ishii_2025 | irrelevant | 0 | 0 | The paper is a study on immunology and bacterial infection in mice, where cortisone acetate is used only as an agent to reactivate infection, and no pharmacokinetic parameters are reported. |
| popPK | Johannsson_2007 | irrelevant | 1 | 0 | The paper is a review discussing glucocorticoid replacement therapy and formulation concepts, with no original pharmacokinetic parameter values (CL, V, ka, etc.) for cortisone acetate reported in the provided evidence. |
| popPK | Kalter_1981 | irrelevant | 0 | 0 | The study is a teratogenicity risk assessment in mice focused on dose-response for malformations, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Karyotakis_1995 | irrelevant | 0 | 0 | The study is an in vivo antifungal efficacy trial in mice where cortisone acetate is used solely to induce immunosuppression, with no pharmacokinetic parameters reported for it. |
| popPK | Keilholz_1986 | irrelevant | 0 | 0 | The paper is a clinical case report on drug-drug interactions affecting fludrocortisone requirements and does not provide population pharmacokinetic parameters for cortisone acetate. |
| popPK | Klausner_1975 | irrelevant | 0 | 0 | The study investigates the effect of cortisone acetate on the clearance of red blood cells and colloidal particles, using cortisone as a pharmacological agent rather than measuring its own pharmacokinetic parameters. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper reviews sugar metabolism in enterobacteria and has no pharmacokinetic data for cortisone acetate. |
| popPK | Lepak_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of the antifungal drug SF001 in mice, with no mention or data for cortisone acetate. |
| popPK | Lewis_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of amphotericin B and itraconazole in mice, using cortisone acetate only as an immunosuppressant for model induction without reporting its PK parameters. |
| popPK | Lønning_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of warfarin in patients receiving cortisone acetate as a co-administered drug, not the pharmacokinetics of cortisone acetate itself. |
| popPK | Løvås_2003 | irrelevant | 0 | 0 | The paper is a clinical review discussing dosage recommendations for cortisone acetate in Addison's disease and contains no quantitative pharmacokinetic parameter estimates or compartmental models. |
| popPK | Malik_2019 | irrelevant | 0 | 0 | The paper reports in vitro enzyme inhibition (IC50) of arginase by cortisone acetate, not pharmacokinetic parameters for the drug. |
| popPK | Mosier_1976 | irrelevant | 0 | 0 | The study investigates the effects of cortisone acetate on cartilage sulfation and somatomedin levels (pharmacodynamics/mechanism), but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Ng_1988 | irrelevant | 0 | 0 | The paper describes an analytical method for determining cortisone acetate content in dosage forms, not a pharmacokinetic study. |
| popPK | Ojo-Amaize_2002 | irrelevant | 0 | 0 | Cortisone acetate is listed only as a standard chemotherapeutic comparator in an anti-tumor activity study, not as the subject of pharmacokinetic analysis. |
| popPK | Pennington_1978 | irrelevant | 0 | 0 | The study is an immunological investigation of drug effects on lung cell populations and bacterial clearance in guinea pigs, containing no pharmacokinetic parameters for cortisone acetate. |
| popPK | Pennington_1978_2 | irrelevant | 0 | 0 | This is a pathology/microbiology study in guinea pigs focusing on Pseudomonas aeruginosa pneumonia, with no pharmacokinetic parameters reported for cortisone acetate. |
| popPK | STEVENS_1958 | irrelevant | 0 | 0 | The study investigates in vitro antibody synthesis and the immunosuppressive effects of cortisone acetate, not its pharmacokinetic parameters. |
| popPK | Salinas_2002 | irrelevant | 0 | 0 | The paper is a systematic review of clinical efficacy in Bell's palsy and contains no pharmacokinetic data or disposition parameters. |
| popPK | Salinas_2004 | irrelevant | 0 | 0 | The paper is a clinical review of corticosteroids for Bell's palsy and does not report any quantitative pharmacokinetic parameters for cortisone acetate. |
| popPK | Schaller_1976 | irrelevant | 0 | 0 | The study is an in-vitro investigation of viral transformation and does not report pharmacokinetic parameters for cortisone acetate. |
| popPK | Scovill_1975 | irrelevant | 0 | 0 | The study evaluates hepatic reticuloendothelial function and phagocytosis, not the pharmacokinetic disposition parameters (CL, V, etc.) of cortisone acetate. |
| popPK | Skerrett_1989 | irrelevant | 0 | 0 | The study focuses on the impact of cortisone acetate on bacterial clearance and immune response in a Legionnaires' disease model, not on the pharmacokinetic parameters of cortisone acetate itself. |
| popPK | Thorngren_1975 | irrelevant | 0 | 0 | The paper is a growth hormone bioassay in rats where cortisone acetate is used only as a survival aid, with no pharmacokinetic parameters reported. |
| popPK | Tomlinson_2002 | irrelevant | 2 | 2 | This is a clinical case report of Cushing's disease where cortisone acetate was administered as a diagnostic challenge to test 11beta-HSD1 activity, not a study dedicated to characterizing the pharmacokinetic parameters (CL, V, ka, etc.) of cortisone acetate itself. |
| popPK | Yan_2014 | irrelevant | 0 | 0 | The study is a pathogenesis/modeling study for fungal rhinosinusitis where cortisone acetate is used solely as an immunosuppressant, and no pharmacokinetic parameters for cortisone acetate are reported. |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper focuses on enzyme engineering (KsdD5) for the industrial biosynthesis of prednisone acetate, not on pharmacogenomic effects on human PK or PD parameters. |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of triamcinolone acetonide, using cortisone acetate only as an internal standard for analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcortisone_acetate%5D&amp;body=Drug%3A%20cortisone_acetate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cortisone_acetate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
