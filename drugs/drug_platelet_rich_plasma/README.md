<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Platelet Rich Plasma&quot;}]"></div>

# Platelet Rich Plasma

- **generic name:** Platelet Rich Plasma
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19295](https://go.drugbank.com/drugs/DB19295) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Platelet-rich_plasma">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cao_2023_VAS_pain](drugs/drug_platelet_rich_plasma/pd_Cao_2023_VAS_pain.md) | VAS pain ← platelet_rich_plasma · direct Emax (saturable) effect | — | Cao Y et al., A model-based quantitative analysis of…, International journal of su… (2023) | [10.1097/JS9.0000000000000337](https://doi.org/10.1097/JS9.0000000000000337) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cao_2023_WOMAC_function](drugs/drug_platelet_rich_plasma/pd_Cao_2023_WOMAC_function.md) | WOMAC function ← platelet_rich_plasma · direct Emax (saturable) effect | — | Cao Y et al., A model-based quantitative analysis of…, International journal of su… (2023) | [10.1097/JS9.0000000000000337](https://doi.org/10.1097/JS9.0000000000000337) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cao_2023_WOMAC_pain](drugs/drug_platelet_rich_plasma/pd_Cao_2023_WOMAC_pain.md) | WOMAC pain ← platelet_rich_plasma · direct Emax (saturable) effect | — | Cao Y et al., A model-based quantitative analysis of…, International journal of su… (2023) | [10.1097/JS9.0000000000000337](https://doi.org/10.1097/JS9.0000000000000337) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cao_2023_WOMAC_stiffness](drugs/drug_platelet_rich_plasma/pd_Cao_2023_WOMAC_stiffness.md) | WOMAC stiffness ← platelet_rich_plasma · direct Emax (saturable) effect | — | Cao Y et al., A model-based quantitative analysis of…, International journal of su… (2023) | [10.1097/JS9.0000000000000337](https://doi.org/10.1097/JS9.0000000000000337) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **PDGFRB** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Szyluk_2022](drugs/drug_platelet_rich_plasma/pgx_Szyluk_2022_PDGFRB_Q100.md) | Szyluk K et al., Polymorphic Variants of the PDGFRB Gene…, Journal of clinical medicine (2022) | [10.3390/jcm11216362](https://doi.org/10.3390/jcm11216362) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=platelet_rich_plasma).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PDGFRB (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 11:32 | 42:24 | 0/0/0 | 4/0/0 | 0/0/1 | 1,482,906/92,686 | einfracz / qwen3.8-27b | 48 | 23/25 | 48/0 | 0 |

## Coverage

- **PubMed hits:** 917 matched, 285 returned
- **screened:** 47  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_19 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Machleidt_1989.pdf` | Machleidt C et al., Multifactorial genesis of enhanced plat…, Kidney international (1989) | pd | 5 | [10.1038/ki.1989.310](https://doi.org/10.1038/ki.1989.310) | [2532267](https://www.ncbi.nlm.nih.gov/pubmed/2532267) | metadata signals extractable PD data (EC50) |
| `Rebello_1998.pdf` | Rebello SS et al., Pharmacokinetics and pharmacodynamics o…, Journal of cardiovascular p… (1998) | pd | 5 | [10.1097/00005344-199809000-00021](https://doi.org/10.1097/00005344-199809000-00021) | [9733364](https://www.ncbi.nlm.nih.gov/pubmed/9733364) | metadata signals extractable PD data (sigmoid) |
| `Barinov_2017.pdf` | Barinov EF et al., [Interaction of epinephrine and ADP in…, Patologicheskaia fiziologii… (2017) | pd | 4 |  | [29215839](https://www.ncbi.nlm.nih.gov/pubmed/29215839) | metadata signals extractable PD data (EC50) |
| `Boukhatem_2026.pdf` | Boukhatem I et al., Impact of C-terminal amidation on plate…, Journal of thrombosis and h… (2026) | pd | 4 | [10.1016/j.jtha.2026.09.030](https://doi.org/10.1016/j.jtha.2026.09.030) | [42810688](https://www.ncbi.nlm.nih.gov/pubmed/42810688) | metadata signals extractable PD data (EC50) |
| `Dautov_2014.pdf` | Dautov RF et al., Hypoxic potentiation of nitrite effects…, Nitric oxide : biology and… (2014) | pd | 4 | [10.1016/j.niox.2014.05.005](https://doi.org/10.1016/j.niox.2014.05.005) | [24858215](https://www.ncbi.nlm.nih.gov/pubmed/24858215) | metadata signals extractable PD data (EC50) |
| `Fleming_1975.pdf` | Fleming JS et al., Pharmacology of a potent, new antithrom…, The Journal of pharmacology… (1975) | pd | 4 |  | [1151769](https://www.ncbi.nlm.nih.gov/pubmed/1151769) | metadata signals extractable PD data (EC50) |
| `Lin_1998.pdf` | Lin CN et al., Stereochemistry and biological activiti…, Biochimica et biophysica ac… (1998) | pd | 4 | [10.1016/s0304-4165(97)00142-6](https://doi.org/10.1016/s0304-4165(97)00142-6) | [9545557](https://www.ncbi.nlm.nih.gov/pubmed/9545557) | metadata signals extractable PD data (IC50) |
| `Martin_1993.pdf` | Martin U et al., Differential fibrinolytic properties of…, Blood coagulation & fibrino… (1993) | pd | 4 | [10.1097/00001721-199304000-00004](https://doi.org/10.1097/00001721-199304000-00004) | [8388740](https://www.ncbi.nlm.nih.gov/pubmed/8388740) | metadata signals extractable PD data (Emax) |
| `Mayeux_1988.pdf` | Mayeux PR et al., The affinities of prostaglandin H2 and…, Biochemical and biophysical… (1988) | pd | 4 | [10.1016/s0006-291x(88)80311-5](https://doi.org/10.1016/s0006-291x(88)80311-5) | [2974286](https://www.ncbi.nlm.nih.gov/pubmed/2974286) | metadata signals extractable PD data (EC50) |
| `Moschos_2018.pdf` | Moschos MM et al., Anti-platelet effects of vitamin supple…, Cutaneous and ocular toxico… (2018) | pd | 4 | [10.1080/15569527.2017.1409754](https://doi.org/10.1080/15569527.2017.1409754) | [29171298](https://www.ncbi.nlm.nih.gov/pubmed/29171298) | metadata signals extractable PD data (IC50) |
| `Patel_1998.pdf` | Patel Y et al., Functional characterization of PM6/13,…, Thrombosis and haemostasis (1998) | pd | 4 |  | [9459345](https://www.ncbi.nlm.nih.gov/pubmed/9459345) | metadata signals extractable PD data (EC50) |
| `Rohrbach_1985.pdf` | Rohrbach MS et al., Protection by plasma proteins against c…, Biochemical medicine (1985) | pd | 4 | [10.1016/0006-2944(85)90110-3](https://doi.org/10.1016/0006-2944(85)90110-3) | [4084241](https://www.ncbi.nlm.nih.gov/pubmed/4084241) | metadata signals extractable PD data (EC50) |
| `Soares_2020.pdf` | Soares TG et al., Biochemical and functional properties o…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2019.11.033](https://doi.org/10.1016/j.ijbiomac.2019.11.033) | [31759013](https://www.ncbi.nlm.nih.gov/pubmed/31759013) | metadata signals extractable PD data (IC50) |
| `Tselepis_1999.pdf` | Tselepis AD et al., Platelet aggregatory response to platel…, Cardiovascular research (1999) | pd | 4 | [10.1016/s0008-6363(99)00078-4](https://doi.org/10.1016/s0008-6363(99)00078-4) | [10536703](https://www.ncbi.nlm.nih.gov/pubmed/10536703) | metadata signals extractable PD data (EC50) |
| `Yang_2022.pdf` | Yang J et al., An optimized agonist peptide of proteas…, Platelets (2022) | pd | 4 | [10.1080/09537104.2022.2053091](https://doi.org/10.1080/09537104.2022.2053091) | [35343875](https://www.ncbi.nlm.nih.gov/pubmed/35343875) | metadata signals extractable PD data (EC50) |
| `Yokoyama_2013.pdf` | Yokoyama H et al., Prediction of antiplatelet effects of a…, Clinical and applied thromb… (2013) | pd | 4 | [10.1177/1076029613484084](https://doi.org/10.1177/1076029613484084) | [23590878](https://www.ncbi.nlm.nih.gov/pubmed/23590878) | metadata signals extractable PD data (EC50) |
| `Zembowicz_1990.pdf` | Zembowicz A et al., Vasorelaxant and platelet-suppressant p…, Polish journal of pharmacol… (1990) | pd | 4 |  | [2124687](https://www.ncbi.nlm.nih.gov/pubmed/2124687) | metadata signals extractable PD data (EC50) |
| `Jarrar_2025.pdf` | Jarrar Y et al., Identification of UDP-Glucuronosyltrans…, Platelets (2025) | pgx | 7 | [10.1080/09537104.2025.2536306](https://doi.org/10.1080/09537104.2025.2536306) | [40719327](https://www.ncbi.nlm.nih.gov/pubmed/40719327) | metadata signals extractable PGX data (UGT1A1, PK/PD-context) |
| `Calderón-Cruz_2015.pdf` | Calderón-Cruz B et al., C3435T polymorphism of the ABCB1 gene i…, Thrombosis research (2015) | pgx | 5 | [10.1016/j.thromres.2015.08.025](https://doi.org/10.1016/j.thromres.2015.08.025) | [26362473](https://www.ncbi.nlm.nih.gov/pubmed/26362473) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 11:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd_2020 | irrelevant | 0 | 0 | The paper is a clinical trial comparing treatments for diabetic vitreous hemorrhage and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Abdel-Rahman_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PRP for melasma, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Alarayyed_1995 | irrelevant | 0 | 0 | The study investigates in vitro platelet aggregation mechanisms and is not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Alarayyid_1994 | irrelevant | 0 | 0 | The study is an in-vitro investigation of platelet stability and aggregation responses, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Alder_2026 | irrelevant | 0 | 0 | The paper investigates glymphatic system activity and cortical thinning in first-episode psychosis using MRI, and contains no pharmacokinetic data for platelet_rich_plasma. |
| PGx | Ali_2023 | not_relevant | 0 | 0 | The paper uses SNPs as markers to track platelet survival (PK) but does not report how genetic variants affect the pharmacokinetics or pharmacodynamics of the drug. |
| popPK | Allison_2025 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of PRP for pain relief, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Antonopoulou_2022 | irrelevant | 0 | 0 | The study investigates platelet aggregation and PAF production in response to SARS-CoV-2 spike protein, which is a functional/mechanistic study, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Anz_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PRP for knee osteoarthritis and does not report any pharmacokinetic parameters. |
| popPK | Araki_1981 | irrelevant | 0 | 0 | The study investigates the mechanism of dexamethasone's protective effect against arachidonate-induced death in rabbits, using platelet-rich plasma only as an in-vitro reagent for aggregation assays, not as the subject drug for PK analysis. |
| popPK | Banerjee_1985 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of prostaglandin derivatives (M&B 28,767) on platelets and cardiovascular systems, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Banks_2005 | irrelevant | 0 | 0 | The study is a proteomic analysis of blood sample processing effects using SELDI mass spectrometry and does not report any pharmacokinetic parameters for platelet-rich plasma. |
| PGx | Baradaran-Rafii_2023 | not_relevant | 0 | 0 | The paper is a clinical case series evaluating the efficacy of a surgical technique using platelet-rich plasma and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Barastegui_2026 | irrelevant | 0 | 0 | The study reports clinical functional scores (FADI, VAS) for cartilage repair outcomes, not pharmacokinetic parameters (CL, V, ka) for platelet-rich plasma. |
| popPK | Barinov_2016 | irrelevant | 0 | 0 | The study investigates platelet reactivity and adrenergic receptor function in patients with pyelonephritis, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Barinov_2017 | irrelevant | 0 | 0 | The study investigates platelet aggregation and function in response to agonists, not the pharmacokinetic disposition parameters of platelet-rich plasma as a drug. |
| popPK | Baskakov_2005 | irrelevant | 0 | 0 | The paper describes in vitro prion protein polymerization kinetics and is unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Bett_2017 | irrelevant | 0 | 0 | The paper describes a heparin purification process and prion removal, containing no pharmacokinetic data for platelet-rich plasma. |
| popPK | Bi_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Polygonatum sibiricum polysaccharide, not platelet_rich_plasma. |
| popPK | Bierend_2008 | irrelevant | 0 | 0 | The study investigates platelet aggregation and genetic polymorphisms, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma. |
| popPK | Boon_2020 | irrelevant | 0 | 0 | The paper is a neuropathological study of Alzheimer's disease plaques and contains no pharmacokinetic data for platelet-rich plasma. |
| popPK | Boukhatem_2026 | irrelevant | 0 | 0 | no_text gate: only 194 chars of text extracted (&lt; 400) |
| popPK | Brantl_2014 | irrelevant | 0 | 0 | The study investigates the mechanism of platelet activation by endocannabinoids in platelet-rich plasma (PRP) as a biological matrix, not the pharmacokinetics of PRP as a drug. |
| popPK | Brar_2024 | irrelevant | 0 | 0 | The paper is a clinical ophthalmology study on anti-VEGF injections for diabetic retinopathy and does not involve platelet-rich plasma or pharmacokinetic modeling. |
| popPK | Bravo_2014 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of a skin disorder with adalimumab and contains no pharmacokinetic data for platelet_rich_plasma. |
| popPK | Bubphachat_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on TDP-43 neuropathies and proteasome function, unrelated to the pharmacokinetics of platelet-rich plasma. |
| popPK | Buccellati_2006 | irrelevant | 0 | 0 | The study characterizes the pharmacological activity of 2NTX-99, not platelet-rich plasma, which is used only as a biological matrix for in vitro aggregation assays. |
| popPK | Buchholz_2026 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of isothiocyanates on platelet function and thrombosis, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma. |
| PGx | Bunjaj_2023 | not_relevant | 0 | 0 | The paper is a systematic review of PRP efficacy for psoriasis and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of platelet-rich plasma as a therapeutic intervention for pain, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Carmona_2026 | irrelevant | 0 | 0 | The study characterizes the biological mediator profiles (growth factors, cytokines) of platelet-rich plasma/gel in dogs, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Carmona_2026_2 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of cytokine and growth factor concentrations in tendon explants, not a pharmacokinetic study reporting disposition parameters for platelet-rich plasma. |
| popPK | Carmona_2026_3 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of inflammatory mediators in canine cartilage, not a pharmacokinetic study of platelet-rich plasma. |
| popPK | Chan_2024 | irrelevant | 0 | 0 | The paper is a study of platelet function and reactivity assays (aggregometry), not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Chao_1992 | irrelevant | 0 | 0 | The paper is a mechanistic study on peptide agonists for the thrombin receptor and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Checketts_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical outcomes (retear rates and functional scores) for rotator cuff repair, not a pharmacokinetic study, and contains no PK parameters for platelet-rich plasma. |
| popPK | Christoudia_2024 | irrelevant | 0 | 0 | The paper investigates the anti-prion effects of anthocyanins (Oenin and Myrtillin) in in vitro models and does not involve platelet_rich_plasma or any pharmacokinetic parameters. |
| popPK | Colini_2022 | irrelevant | 0 | 0 | The paper describes a prion disease drug strategy (compound 5/ARN1468) and does not involve platelet_rich_plasma or report any pharmacokinetic parameters for it. |
| popPK | Crawford_2025 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PRP on pain and tendon elasticity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Cunha_2023 | irrelevant | 0 | 0 | The study analyzes platelet reactivity and aggregation in platelet-rich plasma (PRP) as a biological sample, not the pharmacokinetics of a drug named "platelet_rich_plasma". |
| popPK | Dautov_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nitrite effects in platelet-rich plasma, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| PGx | Dautov_2014 | not_relevant | 0 | 0 | The paper investigates the effect of hypoxia and deoxyhemoglobin on nitrite's pharmacodynamic effects, not the effect of a gene variant/genotype. |
| popPK | Deleault_2003 | irrelevant | 0 | 0 | The paper studies prion protein expression in Drosophila and does not involve the drug platelet_rich_plasma or any pharmacokinetic parameters. |
| PGx | Deng_2025 | not_relevant | 0 | 0 | The paper is a general review of pain management innovations and does not report specific pharmacogenomic effects on the PK or PD of platelet-rich plasma. |
| popPK | Dizdar_2024 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of PRP on nasal mucosal healing (crusting, obstruction scores) and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Dolegowska_2012 | irrelevant | 0 | 0 | The paper is a review of platelet lipidomics and storage lesions, containing no pharmacokinetic parameters or quantitative disposition data for platelet-rich plasma. |
| popPK | Douglas_1994 | irrelevant | 0 | 0 | The paper discusses bacterial-protein interactions in the oral cavity and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Dresse_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dipyridamole, using platelet-rich plasma only as a biological matrix for ex vivo adenosine uptake assays, not as the subject drug. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a safety re-evaluation of erythritol (a food additive) and does not contain pharmacokinetic data for platelet-rich plasma. |
| popPK | Elhelaly_2013 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on PrP(Sc) accumulation in immune cells and does not involve the drug platelet_rich_plasma or any pharmacokinetic modeling. |
| popPK | Fleming_1975 | irrelevant | 0 | 0 | The study investigates the pharmacology of BL-3459, using platelet-rich plasma only as a biological sample for in vitro aggregation assays, not as the subject drug for PK analysis. |
| popPK | Forloni_2013 | irrelevant | 0 | 0 | The paper is a review of prion disease therapies and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | Fortier_2016 | irrelevant | 0 | 0 | The study is a preclinical efficacy trial for cartilage repair in horses, not a pharmacokinetic study, and reports no disposition parameters for platelet-rich plasma. |
| popPK | Frederiksen_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of epsilon-aminocaproic acid (EACA), not platelet-rich plasma, which is only used as a diagnostic medium for measuring antifibrinolytic effects. |
| popPK | Frei_2026 | irrelevant | 0 | 0 | The paper describes phenotypic screening for prion protein lowering in cells and does not involve platelet_rich_plasma or any pharmacokinetic parameters. |
| PGx | Friede_2023 | not_relevant | 0 | 0 | The paper studies the effect of antiplatelet drugs (aspirin, ticagrelor) on gene expression and bleeding risk, not the effect of a gene variant on the PK/PD of platelet_rich_plasma. |
| popPK | Gandhi_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the bispecific antibody HMB-001, not platelet-rich plasma, which is not the subject drug. |
| popPK | Gavriil_2019 | irrelevant | 0 | 0 | The study investigates the effect of a plant extract supplement on platelet aggregation and PAF metabolism in human platelet-rich plasma, but does not report pharmacokinetic parameters (CL, V, etc.) for platelet-rich plasma as a drug. |
| popPK | Gilch_2007 | irrelevant | 0 | 0 | The paper discusses prion disease mechanisms and therapeutic strategies, not the pharmacokinetics of platelet-rich plasma. |
| PGx | Giusti_2007 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on platelet function (PD) for clopidogrel, not for the drug 'platelet_rich_plasma'. |
| popPK | Glatzel_2005 | irrelevant | 0 | 0 | The paper investigates prion pathogenesis and neprilysin activity in mice, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Gustafsson_2013 | irrelevant | 0 | 0 | The paper describes a small molecule procoagulant (AZ10047130) and its in-vitro coagulation effects, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Hada_1993 | irrelevant | 0 | 0 | The study measures platelet receptor binding characteristics (Kd, Bmax) and aggregation in platelet-rich plasma, which is a pharmacodynamic/mechanistic assay, not a pharmacokinetic study of platelet_rich_plasma as a drug. |
| popPK | Hao_2020 | irrelevant | 0 | 0 | The paper is a review of prion disease and autophagy, containing no pharmacokinetic data for platelet_rich_plasma. |
| popPK | Hendra_1991 | irrelevant | 0 | 0 | The study investigates platelet function and lipid peroxidation markers in myocardial infarction patients, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Hernandez-Rapp_2014 | irrelevant | 0 | 0 | The paper is a review on prion protein signaling and amyloid beta clearance, unrelated to the pharmacokinetics of platelet_rich_plasma. |
| PGx | Hostnik_2025 | not_relevant | 0 | 0 | The paper is a narrative review of erectile dysfunction in diabetes and does not report pharmacogenomic effects on the PK or PD of platelet-rich plasma. |
| popPK | Hrubša_2026 | irrelevant | 0 | 0 | The study investigates platelet aggregation (pharmacodynamics) in humans, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Islam_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy and radiographic progression of PRP in knee osteoarthritis, not its pharmacokinetic parameters. |
| popPK | Ismail_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of platelet-rich plasma for acne scars, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Iwahashi_2011 | irrelevant | 0 | 0 | The paper studies prostaglandin D2 receptor antagonists, using platelet-rich plasma only as an in-vitro assay system, not as the subject drug for PK analysis. |
| PGx | Jarosz_2025 | not_relevant | 2 | 5 | The study reports associations between MMP3 genotypes and clinical efficacy outcomes (pain scores, MCID) rather than specific pharmacokinetic or pharmacodynamic parameters of the platelet-rich plasma itself. |
| PGx | Jarrar_2025 | not_relevant | 0 | 0 | The paper studies UDP-Glucuronosyltransferase mRNA levels in platelets regarding smoking status, not the pharmacokinetics or pharmacodynamics of platelet-rich plasma. |
| popPK | Jeffrey_2013 | irrelevant | 0 | 0 | The paper is a review on protein misfolding in neurodegenerative diseases and contains no pharmacokinetic data for platelet_rich_plasma. |
| popPK | Jiang_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clopidogrel, not platelet_rich_plasma. |
| popPK | Jones_2018 | irrelevant | 0 | 0 | The paper is a review of the economics and regulation of PRP, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Kamada_2024 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy (pain scores) of PRP injections, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kaplan_1984 | irrelevant | 0 | 0 | The study measures the clearance of radiolabeled platelets (a cell type) from the circulation, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Karina_2021 | irrelevant | 0 | 0 | The study measures cytokine levels (IL-1β) and clinical outcomes, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma. |
| popPK | Kato_2026 | irrelevant | 0 | 0 | The study is a histological safety assessment of PRP in rabbit knees and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Kaur_2025 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of NSAID analogues and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Kemmochi_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of platelet-rich plasma (PRP) for knee osteoarthritis, reporting clinical outcomes (VAS, KOOS) rather than pharmacokinetic parameters (CL, V, ka). |
| popPK | Kereiakes_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug RUC-4 (a glycoprotein IIb/IIIa inhibitor), not for platelet-rich plasma. |
| popPK | Ko_1993 | irrelevant | 0 | 0 | The paper studies the pharmacological mechanism of daphnoretin on platelets, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Kobzar_1997 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of 8-iso-PGE2 on platelet aggregation in platelet-rich plasma, not the pharmacokinetic disposition parameters of platelet-rich plasma itself. |
| popPK | Kobzar_2006 | irrelevant | 0 | 0 | The study measures platelet aggregation activity in platelet-rich plasma (PRP) as a biological sample, not the pharmacokinetic disposition of a drug named "platelet_rich_plasma". |
| popPK | Kolovou_2012 | irrelevant | 0 | 0 | The study measures platelet aggregation (EC50) and PAF enzyme activities in platelet-rich plasma, which are pharmacodynamic and biochemical parameters, not pharmacokinetic disposition parameters (CL, V, ka) for platelet_rich_plasma as a drug. |
| popPK | Koster_2003 | irrelevant | 0 | 0 | The paper is a review of therapeutic agents for transmissible spongiform encephalopathies and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | Krauss_1996 | irrelevant | 0 | 0 | The paper is a pharmacological study of thromboxane receptor subtypes using platelet-rich plasma as a biological assay system, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Künnapuu_2021 | irrelevant | 0 | 0 | The paper is a review of VEGF biology and proteolytic processing, containing no pharmacokinetic data for platelet-rich plasma. |
| popPK | Lai_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on prion diseases and microglia, unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Lan_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on necrotizing enterocolitis and thromboinflammation, not a pharmacokinetic study of platelet-rich plasma. |
| popPK | Lawrence_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on prion disease and neuronal ESCRT-0 function in mice and humans, containing no pharmacokinetic data for platelet_rich_plasma. |
| popPK | Leiper_1994 | irrelevant | 0 | 0 | The study measures concentrations of fibrinolytic factors (t-PA, PAI) in platelet-rich plasma as a biological sample, not the pharmacokinetic parameters of platelet-rich plasma as a drug. |
| popPK | Leytin_2004 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of shear stress on platelet apoptosis in vitro and does not report any pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Li_2000 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of irbesartan on vasoconstriction and platelet aggregation, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper is a review on melatonin and Alzheimer's disease, unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study investigates quinazoline-benzothiazole derivatives as PAR4 antagonists, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper focuses on Alzheimer's disease mechanisms involving amyloid beta and prion proteins, and does not contain any pharmacokinetic data for platelet-rich plasma. |
| popPK | Lo_1988 | irrelevant | 0 | 0 | The study investigates the physiological role of platelets in pulmonary vascular permeability, not the pharmacokinetic disposition (absorption, distribution, metabolism, excretion) of platelet-rich plasma as a drug. |
| popPK | Loos_2026 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for osteoarthritis treatment using platelet-rich plasma as a therapeutic agent, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Lopez-Aldana_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating wound healing outcomes (scar quality and pain) after PRP application, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Lou_2025 | irrelevant | 0 | 0 | The paper is a review of platelet-derived extracellular vesicles and does not report quantitative pharmacokinetic parameters for platelet-rich plasma. |
| PGx | Lovati_1988 | not_relevant | 0 | 0 | The paper studies a genetic rat strain (IVA-SIV) and its effect on platelet function, but it does not report a pharmacogenomic effect on the PK or PD of the specific drug 'platelet_rich_plasma' (which is a biological product, not a small molecule drug with standard PK/PD parameters in this context, and the study focuses on endogenous physiology rather than drug response). |
| popPK | López-Pérez_2020 | irrelevant | 0 | 0 | The paper is a review on autophagy in prion diseases and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | MacGillivray_2018 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of Pityriasis Rubra Pilaris with acitretin and methotrexate, containing no pharmacokinetic data for platelet_rich_plasma. |
| popPK | Machleidt_1989 | irrelevant | 0 | 0 | The study investigates platelet aggregation and release of markers in platelet-rich plasma as a diagnostic/functional assay, not the pharmacokinetic disposition of platelet-rich plasma as a drug. |
| popPK | Manca_2020 | irrelevant | 0 | 0 | The paper is a review of diagnostic assays for neurodegenerative proteins and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | Marciniak_2001 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic assay measuring platelet aggregation inhibition by GPIIb/IIIa antagonists, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Martin_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of fibrinolytic activity (clot lysis) of a plasminogen activator, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Martin_2021 | irrelevant | 0 | 0 | The paper is a study on prion persistence in mice and does not involve the drug platelet_rich_plasma or any pharmacokinetic parameters. |
| popPK | Mary_2024 | irrelevant | 0 | 0 | The study focuses on the formulation of a cream containing bacteriophage and platelet lysate for wound healing and antibacterial effects, not on the pharmacokinetic parameters (CL, V, etc.) of platelet-rich plasma. |
| popPK | Mayeux_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and receptor binding of prostaglandins (TXA2/PGH2) in platelets, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Merritt_1991 | irrelevant | 0 | 0 | The study investigates the mechanism of action of octimibate on platelet aggregation and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Michalis_2002 | irrelevant | 0 | 0 | The study investigates platelet aggregation in platelet-rich plasma as a diagnostic biomarker for coronary syndromes, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Milton_1980 | irrelevant | 0 | 0 | The study examines the kinetics of platelet shape change (a functional response) in platelet-rich plasma, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Moein_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of apitolisib, using platelet-rich plasma only as a surrogate matrix for biomarker measurement, not as the subject drug. |
| popPK | Mohrland_1990 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of furegrelate, not platelet-rich plasma, which is used only as a biological sample for assay. |
| popPK | Moon_1990 | irrelevant | 0 | 0 | The study is an in vitro pharmacological bioassay of platelet activation by PAF, not a pharmacokinetic study of platelet-rich plasma as a drug. |
| popPK | Moradian_2026 | irrelevant | 0 | 0 | The study is an in vitro tissue culture experiment evaluating the effect of platelet-rich plasma on cell preservation, not a pharmacokinetic study. |
| popPK | Mostafa_2026 | irrelevant | 0 | 0 | The paper studies the effect of CpG oligodeoxynucleotides on prion disease in mice and does not involve platelet-rich plasma or its pharmacokinetics. |
| popPK | Munteanu_2025 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of PRP on hamstring strength recovery after ACL reconstruction and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for PRP. |
| popPK | Neubeck_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dilevalol, not platelet_rich_plasma. |
| popPK | Neupane_2023 | irrelevant | 0 | 0 | The paper is an in silico study on anti-prion phytochemicals and does not involve platelet_rich_plasma or its pharmacokinetics. |
| popPK | Noh_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of indobufen, and platelet-rich plasma is used as a reagent for in vitro aggregation tests, not as the subject drug. |
| popPK | Nunez_1986 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of PAF-acether inhibitors on platelet aggregation, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Nuñez_2024 | irrelevant | 0 | 0 | The paper is a clinical case report on the therapeutic use of platelet-rich plasma for a muscle injury and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Nylander_2013 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of ticagrelor on platelet aggregation, using platelet-rich plasma (PRP) as a biological matrix rather than as the subject drug for pharmacokinetic analysis. |
| popPK | OConnell_2012 | irrelevant | 0 | 0 | The paper describes the clinical use of a platelet-rich fibrin matrix for wound healing and does not report any pharmacokinetic parameters. |
| popPK | Ohashi_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vapiprost, not platelet-rich plasma, which is only used as a diagnostic medium for platelet aggregation assays. |
| popPK | Oka_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of platelet-derived factor concentrate (PFC-FD) for knee osteoarthritis and reports no pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Okwu_1992 | irrelevant | 0 | 0 | The study investigates receptor desensitization and binding kinetics in platelet-rich plasma, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Ortved_2024 | irrelevant | 0 | 0 | The study measures protein concentrations (A2M) in processed blood products, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Otvos_2002 | irrelevant | 0 | 0 | The paper discusses prion protein post-translational modifications and is unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Paclíková_2025 | irrelevant | 0 | 0 | The paper is an ex-vivo platelet aggregation study investigating the effects of antiplatelet drugs (ASA, ticagrelor, vorapaxar, 4-methylcatechol) on human blood samples, and does not report pharmacokinetic parameters (CL, V, etc.) for platelet-rich plasma. |
| popPK | Pagadala_2017 | irrelevant | 0 | 0 | The paper is a review on in silico strategies for prion diseases and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of platelet-rich plasma for low back pain using MRI and symptom scores, and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Panasci_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinblastine (the drug) loaded onto platelets, not the pharmacokinetics of platelet-rich plasma itself as a drug. |
| popPK | Pankiewicz_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study on prion disease and antibody therapy in cell culture, unrelated to the pharmacokinetics of platelet-rich plasma. |
| popPK | Panunzio_2026 | irrelevant | 0 | 0 | The paper is a systematic review of clinical efficacy for Peyronie's disease and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for platelet-rich plasma. |
| popPK | Park_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for triflusal (and its metabolite HTB), not for platelet-rich plasma, which is only used as a sample matrix for platelet aggregation assays. |
| popPK | Pashek_2023 | irrelevant | 0 | 0 | The study investigates the association between alcohol consumption and platelet reactivity (function) in platelet-rich plasma samples, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Pasztaleniec_2026 | irrelevant | 0 | 0 | The study investigates inflammatory biomarkers (cytokines and microRNAs) and clinical outcomes, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma. |
| popPK | Patel_1998 | irrelevant | 0 | 0 | The paper characterizes a monoclonal antibody's effect on platelet aggregation and ligand binding, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Perkowski_1983 | irrelevant | 0 | 0 | The study is a mechanistic investigation of pulmonary pathophysiology in sheep where platelet-rich plasma is used as a diagnostic/comparator agent to rule out platelet aggregation, not as a subject drug for pharmacokinetic analysis. |
| PGx | Pike_2015 | not_relevant | 0 | 0 | The paper investigates the diagnostic utility of thrombin generation assays in Factor XI deficiency, not the pharmacokinetics or pharmacodynamics of platelet-rich plasma as a therapeutic drug. |
| PGx | Primorac_2021 | not_relevant | 0 | 0 | The paper is a general review of osteoarthritis treatments and guidelines, mentioning platelet-rich plasma only as a biological option without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Radomski_2017 | irrelevant | 0 | 0 | The paper evaluates the pathogen safety of an intravenous immune globulin product and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Rahman_2024 | irrelevant | 0 | 0 | The paper is a clinical review of IL-23 inhibitors for dermatology and does not contain pharmacokinetic data for platelet-rich plasma. |
| popPK | Ramsook_2016 | irrelevant | 0 | 0 | The paper is a review discussing the timing of PRP injections relative to antithrombotic therapy and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for platelet-rich plasma itself. |
| popPK | Rebello_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of SM-20302, not platelet-rich plasma, which is used only as a diagnostic medium for ex vivo aggregation assays. |
| PGx | Reimann_2023 | not_relevant | 0 | 0 | The study reports a null result, finding no impact of the PDE5A polymorphism on platelet aggregation parameters. |
| popPK | Reinhart_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacology of BI 685509, and platelet-rich plasma is used only as an in vitro matrix for cGMP measurement, not as the subject drug for PK analysis. |
| popPK | Renaud_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for glenzocimab (ACT017), not platelet-rich plasma. |
| PGx | Rick_1987 | not_relevant | 0 | 0 | The paper describes a case of thrombocytopenia in a patient with von Willebrand disease and does not report pharmacogenomic effects on the PK or PD of platelet-rich plasma as a therapeutic agent. |
| popPK | Ringin_2021 | irrelevant | 0 | 0 | The paper is a clinical case series regarding the treatment of Pityriasis Rubra Pilaris and does not contain any pharmacokinetic data for platelet-rich plasma. |
| popPK | Rohrbach_1985 | irrelevant | 0 | 0 | The study investigates the mechanism of platelet activation by tannins in vitro and does not report pharmacokinetic parameters for platelet-rich plasma. |
| PGx | Rossano_2017 | not_relevant | 0 | 0 | The paper reports an association between genetic variants and clinical efficacy (hair density), not a pharmacokinetic or pharmacodynamic parameter of the drug itself. |
| popPK | Russell_1984 | irrelevant | 0 | 0 | The paper studies Haemophilus influenzae type b (Hib) antigen (PRP) in meningitis patients, not the drug platelet-rich plasma, and reports no pharmacokinetic parameters for the drug. |
| popPK | Ruzov_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of celecoxib and aspirin, not platelet-rich plasma. |
| popPK | Rüzgar_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating pain and wound healing outcomes, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sabzehei_2026 | irrelevant | 0 | 0 | The paper is a review of prion disease therapeutics and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | Saini_2026 | irrelevant | 0 | 0 | The study evaluates the therapeutic efficacy of PRP for endometritis in cattle and reports clinical outcomes (conception rate, cytokines), not pharmacokinetic parameters. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | The paper is a review of chitosan-based hydrogels and does not contain pharmacokinetic data for platelet-rich plasma. |
| popPK | Samama_1994 | irrelevant | 0 | 0 | The paper discusses the antithrombotic mechanisms of low molecular weight heparins using platelet-rich plasma as an experimental medium, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sarode_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 4-factor prothrombin complex concentrate (4F-PCC) and its components (Factor X and FII), not platelet-rich plasma. |
| popPK | Schlüssel_2018 | irrelevant | 0 | 0 | The paper is a statistical analysis plan for a clinical trial evaluating the efficacy of PRP for tendon healing, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Schulz_2026 | not_relevant | 0 | 0 | The study demonstrates that the H4 metabolite overcomes CYP2C19 variability but does not report a specific pharmacogenomic effect size (e.g., change in PK/PD parameter) for a specific genotype on platelet-rich plasma parameters. |
| popPK | Scopelliti_2022 | irrelevant | 0 | 0 | The paper is a review of the immunomodulatory mechanisms of platelet-rich plasma in wound healing and does not report any pharmacokinetic parameters. |
| popPK | Seiler_1990 | irrelevant | 0 | 0 | The study investigates the mechanism of action of SQ-27986 on platelet aggregation in platelet-rich plasma, not the pharmacokinetics of platelet-rich plasma itself. |
| popPK | Shikiya_2014 | irrelevant | 0 | 0 | The paper investigates prion kinetics in a cell-free system (PMCA) and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Shimizu_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the therapeutic efficacy of PRP for patellar tendinopathy and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Shin_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of parabens (methyl-, ethyl-, and propylparaben), not platelet_rich_plasma. |
| popPK | Shoup_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of prion protein disaggregation by chaperones in an in vitro system and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Silber_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 2-aminothiazoles (IND24 and IND81) in mice, not platelet_rich_plasma. |
| popPK | Sills_2023 | irrelevant | 0 | 0 | The paper is a hypothesis for a Phase I study on intrathecal PRP for neurodegenerative diseases and does not report any quantitative pharmacokinetic parameters. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | The paper is a review of hyaluronic acid, chondroitin sulfate, and glucosamine for osteoarthritis, and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Sim_2009 | irrelevant | 0 | 0 | The paper is a review of prion chemotherapeutics and does not contain any pharmacokinetic data for platelet_rich_plasma. |
| popPK | Sirirattanasoporn_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study for dry eye disease and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for platelet-rich plasma. |
| popPK | Smith_1997 | irrelevant | 0 | 0 | The study investigates the release of catecholamines from platelets in platelet-rich plasma (PRP) as a biological system, not the pharmacokinetics of PRP as a drug. |
| popPK | Smith_1997_2 | irrelevant | 0 | 0 | The study investigates platelet serotonin release and content in familial hypercholesterolemia, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Smith_2000 | irrelevant | 0 | 0 | The study investigates platelet catecholamine release (mechanistic/physiological) in platelet-rich plasma, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Souza_2024 | irrelevant | 0 | 0 | The study investigates the pharmacological activity of gamma-terpinene, not the pharmacokinetics of platelet-rich plasma (which is used here as a biological sample for aggregation assays). |
| popPK | Soyka_1994 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro pharmacological activity of thromboxane A2 inhibitors, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Splawinski_1984 | irrelevant | 0 | 0 | The study evaluates the anti-aggregatory activity of PGI2 using platelet-rich plasma as a diagnostic medium, not as the subject drug for pharmacokinetic analysis. |
| popPK | Stewart_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing tendon healing via elastography, not a pharmacokinetic study, and reports no disposition parameters for platelet-rich plasma. |
| popPK | Stratz_2012 | irrelevant | 0 | 0 | The study focuses on micro-RNA profiling in platelets and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Stucki_2008 | irrelevant | 0 | 0 | The paper describes the manufacturing and safety validation of an IVIG product, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of PRP for scar treatment, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Teran_2002 | irrelevant | 0 | 0 | The study investigates platelet aggregation and nitric oxide levels using platelet-rich plasma as a biological sample, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Terres_1989 | irrelevant | 0 | 0 | The study investigates the effect of nicotine on platelet aggregation in rats, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Thackray_2022 | irrelevant | 0 | 0 | The paper studies prion clearance in Drosophila and is unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Tomo_2018 | irrelevant | 0 | 0 | The study investigates receptor expression on platelets in dengue patients and does not report pharmacokinetic parameters for platelet-rich plasma as a drug. |
| popPK | Tremblay_1998 | irrelevant | 0 | 0 | The paper studies prion disease in mice using doxycycline as a control agent and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Truchot_2006 | irrelevant | 0 | 0 | The paper describes a nanofiltration process for removing prions from an immunoglobulin product, not a pharmacokinetic study of platelet-rich plasma. |
| PGx | Tsantes_2013 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomic effect of CYP2C19 on clopidogrel, not platelet_rich_plasma. |
| popPK | Tschopp_2023 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of intra-articular PRP injections for knee osteoarthritis, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Tselepis_1999 | irrelevant | 0 | 0 | The study investigates platelet aggregation and PAF-acetylhydrolase activity in platelet-rich plasma as a biological matrix, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Uematsu_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vapiprost, using platelet-rich plasma (PRP) only as a biological matrix for pharmacodynamic assays, not as the subject drug. |
| PGx | Ulehlova_2014 | not_relevant | 0 | 0 | The paper studies the effect of genetic variants on the response to antiplatelet drugs (aspirin and thienopyridines), not on the pharmacokinetics or pharmacodynamics of platelet-rich plasma itself. |
| popPK | Vilar_2018 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of platelet-rich plasma (PRP) on gait parameters in dogs, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Voors-Pette_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the antibody ACT017, not platelet-rich plasma, which is only used as a reagent for pharmacodynamic assays. |
| popPK | Wakhloo_2024 | irrelevant | 0 | 0 | The paper is a review on autophagy in dental pulp and does not contain any pharmacokinetic data for platelet-rich plasma. |
| popPK | Wallén_1993 | irrelevant | 0 | 0 | The study investigates in vitro platelet aggregation using platelet-rich plasma as a biological sample, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Weber_2006 | irrelevant | 0 | 0 | The paper describes an in vitro study on prion protein propagation and infectivity, which is unrelated to the pharmacokinetics of platelet_rich_plasma. |
| popPK | Witkowski_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and effects of erythritol, not platelet-rich plasma. |
| popPK | Witkowski_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and effects of erythritol, not platelet-rich plasma, which is not the subject drug. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study is a clinical trial comparing surgical techniques for lumbar spondylolysis where platelet-rich plasma is used as an adjunctive biological agent, not as the subject of pharmacokinetic analysis. |
| popPK | Wölfel_1988 | irrelevant | 0 | 0 | The study investigates the in-vitro transport kinetics of 5-hydroxytryptamine in rabbit platelets, not the pharmacokinetic disposition parameters (CL, V, etc.) of platelet-rich plasma as a drug. |
| popPK | Yang_2010 | irrelevant | 0 | 0 | The study investigates the in vitro antibacterial effects of platelet-rich plasma/gel, not its pharmacokinetic disposition parameters. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper describes a pharmacodynamic assay for platelet aggregation and PAR4 antagonists, not the pharmacokinetics of platelet-rich plasma. |
| popPK | Ye_2026 | irrelevant | 0 | 0 | The study is a clinical trial comparing surgical outcomes for frozen shoulder and does not report any pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Yokoyama_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic prediction of aspirin's antiplatelet effects using platelet-rich plasma as a biological matrix, not on the pharmacokinetic parameters of platelet-rich plasma itself. |
| popPK | Yokoyama_2013_2 | irrelevant | 0 | 0 | The study investigates the in vitro interaction between NSAIDs and aspirin on platelet aggregation, not the pharmacokinetic parameters of platelet-rich plasma. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of huaicarbon A/B on platelet aggregation in platelet-rich plasma, not the pharmacokinetics of platelet-rich plasma itself. |
| popPK | Yu_2020 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for talazoparib, not platelet_rich_plasma. |
| popPK | Yue_1991 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of PAF antagonists on platelet aggregation, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Yun_2007 | irrelevant | 0 | 0 | The paper studies the effect of imatinib mesylate on prion disease in mice and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Zembowicz_1990 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of NO-donors on platelet aggregation and vasorelaxation, not the pharmacokinetics of platelet-rich plasma as a drug. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a clinical outcome study comparing treatment protocols for meniscal lesions and does not report any pharmacokinetic parameters (CL, V, etc.) for platelet-rich plasma. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The paper is an in silico study on MMP-13 inhibitors and does not report pharmacokinetic parameters for platelet-rich plasma. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The paper is a clinical ophthalmology study on diabetic retinopathy treatment and does not report pharmacokinetic parameters for platelet_rich_plasma. |
| popPK | Águila_2026 | irrelevant | 0 | 0 | The paper investigates platelet function and thrombosis mechanisms, not the pharmacokinetics of platelet-rich plasma. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplatelet_rich_plasma%5D&amp;body=Drug%3A%20platelet_rich_plasma%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_platelet_rich_plasma%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
