<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Thrombopoietin&quot;}]"></div>

# Thrombopoietin

- **generic name:** Thrombopoietin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06534](https://go.drugbank.com/drugs/DB06534) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Thrombopoietin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CYP2C9** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Liu_2025](drugs/drug_thrombopoietin/pgx_Liu_2025_CYP2C9_safety.md) | Liu X et al., Investigation of the ABCB1 Gene Polymor…, Pharmaceuticals (Basel, Swi… (2025) | [10.3390/ph18060903](https://doi.org/10.3390/ph18060903) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCB1** | `Q40` · Fab | transport | [Liu_2025](drugs/drug_thrombopoietin/pgx_Liu_2025_ABCB1_Q40.md) | Liu X et al., Investigation of the ABCB1 Gene Polymor…, Pharmaceuticals (Basel, Swi… (2025) | [10.3390/ph18060903](https://doi.org/10.3390/ph18060903) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=thrombopoietin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` transport | PGx paper |
| distribution | blood-brain barrier | `ABCB1` transport | PGx paper |
| distribution | placenta | `ABCB1` transport | PGx paper |
| distribution | testis | `ABCB1` transport | PGx paper |
| metabolism | liver | `CYP2C9` safety_allele | PGx paper |
| excretion | kidney | `ABCB1` transport | PGx paper |
| excretion | liver | `ABCB1` transport | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 22:26 | 22:58 | 0/0/0 | 0/0/0 | 1/0/1 | 872,278/44,784 | einfracz / qwen3.8-27b | 15 | 1/14 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 437 matched, 266 returned
- **screened:** 13  ·  **relevant:** 5
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_18 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Samtani_2009.pdf` | Samtani MN et al., Pharmacokinetic and pharmacodynamic mod…, Journal of clinical pharmac… (2009) | popPK | 10 | [10.1177/0091270008329559](https://doi.org/10.1177/0091270008329559) | [19246731](https://pubmed.ncbi.nlm.nih.gov/19246731) | The study reports quantitative PK parameters (half-life 18-36h, Vd 5L) for a thrombopoietin receptor agonist (PEG-TPOm) in a population PK model. |
| `Song_1999.pdf` | Song HF et al., Pharmacokinetics and peripheral platele…, Zhongguo yao li xue bao = A… (1999) | popPK | 10 |  | [10452100](https://pubmed.ncbi.nlm.nih.gov/10452100) | The study reports quantitative PK parameters (half-life, clearance, bioavailability) for recombinant human thrombopoietin in rhesus monkeys. |
| `Arefeva_2023.pdf` | Arefeva AN et al., Comparability of biosimilar romiplostim…, Biologicals : journal of th… (2023) | popPK | 8 | [10.1016/j.biologicals.2023.101666](https://doi.org/10.1016/j.biologicals.2023.101666) | [36871442](https://pubmed.ncbi.nlm.nih.gov/36871442) | The paper describes a pharmacokinetic study of romiplostim (a TPO receptor agonist) in rats and monkeys, but the specific numeric parameter values are not present in the provided evidence. |
| `Sola_2000.pdf` | Sola MC et al., Pharmacokinetics, pharmacodynamics, and…, Pediatric research (2000) | popPK | 8 | [10.1203/00006450-200002000-00010](https://doi.org/10.1203/00006450-200002000-00010) | [10674348](https://pubmed.ncbi.nlm.nih.gov/10674348) | The study reports pharmacokinetic parameters (half-life, peak time) for PEG-rHuMGDF (a thrombopoietin analog) in rhesus monkeys, but lacks specific clearance or volume values. |
| `Xu_2025.pdf` | Xu J et al., Design and synthesis of novel thrombopo…, Bioorganic & medicinal chem… (2025) | popPK | 8 | [10.1016/j.bmc.2025.118365](https://doi.org/10.1016/j.bmc.2025.118365) | [40865503](https://pubmed.ncbi.nlm.nih.gov/40865503) | The study reports quantitative PK parameters (half-life, Cmax) for a thrombopoietin mimetic peptide in mice, which is relevant to TPO pharmacokinetics, though specific clearance or volume values are not explicitly listed. |
| `Zou_2022.pdf` | Zou H et al., A Novel Combination Therapy of Erythrop…, Pharmaceutical research (2022) | popPK | 8 | [10.1007/s11095-022-03304-z](https://doi.org/10.1007/s11095-022-03304-z) | [35661082](https://pubmed.ncbi.nlm.nih.gov/35661082) | The study reports pharmacokinetic (PK) parameters for thrombopoietin in rats, but the specific numeric values are not present in the provided evidence text. |
| `Fan_2022.pdf` | Fan X et al., Fate Determination Role of Erythropoiet…, The Journal of pharmacology… (2022) | pd | 5 | [10.1124/jpet.122.001130](https://doi.org/10.1124/jpet.122.001130) | [35489782](https://www.ncbi.nlm.nih.gov/pubmed/35489782) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Katsube_2016.pdf` | Katsube T et al., Population Pharmacokinetic and Pharmaco…, Clinical pharmacokinetics (2016) | pd | 5 | [10.1007/s40262-016-0411-6](https://doi.org/10.1007/s40262-016-0411-6) | [27209291](https://www.ncbi.nlm.nih.gov/pubmed/27209291) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Krzyzanski_1999.pdf` | Krzyzanski W et al., Basic pharmacodynamic models for agents…, Journal of pharmacokinetics… (1999) | pd | 5 | [10.1023/a:1023249813106](https://doi.org/10.1023/a:1023249813106) | [10948694](https://www.ncbi.nlm.nih.gov/pubmed/10948694) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Krzyzanski_2013.pdf` | Krzyzanski W et al., Pharmacokinetic and pharmacodynamic mod…, Pharmaceutical research (2013) | pd | 5 | [10.1007/s11095-012-0894-2](https://doi.org/10.1007/s11095-012-0894-2) | [23250851](https://www.ncbi.nlm.nih.gov/pubmed/23250851) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Petrov_2025.pdf` | Petrov A et al., Optimization of Romiplostim Biosimilar…, Clinical pharmacology in dr… (2025) | pd | 5 | [10.1002/cpdd.1494](https://doi.org/10.1002/cpdd.1494) | [39702972](https://www.ncbi.nlm.nih.gov/pubmed/39702972) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Wang_2020.pdf` | Wang Z et al., Effect of Food on the Pharmacokinetic a…, Clinical therapeutics (2020) | pd | 5 | [10.1016/j.clinthera.2020.10.002](https://doi.org/10.1016/j.clinthera.2020.10.002) | [33109386](https://www.ncbi.nlm.nih.gov/pubmed/33109386) | metadata signals extractable PD data (PK/PD) |
| `Zhao_2026.pdf` | Zhao X et al., Elastin-like polypeptide enhances the t…, Bioscience, biotechnology,… (2026) | pd | 5 | [10.1093/bbb/zbag014](https://doi.org/10.1093/bbb/zbag014) | [41627289](https://www.ncbi.nlm.nih.gov/pubmed/41627289) | metadata signals extractable PD data (EC50) |
| `Hou_1998.pdf` | Hou J et al., Expression of active thrombopoietin and…, Cytokine (1998) | pd | 4 | [10.1006/cyto.1997.0299](https://doi.org/10.1006/cyto.1997.0299) | [9619369](https://www.ncbi.nlm.nih.gov/pubmed/9619369) | metadata signals extractable PD data (EC50) |
| `Chen_2021.pdf` | Chen J et al., Pharmacokinetics of Eltrombopag in Heal…, European journal of drug me… (2021) | pgx | 8 | [10.1007/s13318-021-00682-4](https://doi.org/10.1007/s13318-021-00682-4) | [33779967](https://www.ncbi.nlm.nih.gov/pubmed/33779967) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `El-Kassar_1998.pdf` | El-Kassar N et al., Clonality analysis of hematopoiesis and…, Leukemia & lymphoma (1998) | pgx | 8 | [10.3109/10428199809050941](https://doi.org/10.3109/10428199809050941) | [9669688](https://www.ncbi.nlm.nih.gov/pubmed/9669688) | metadata signals extractable PGX data (G6PD, PK/PD-context) |
| `Nomoto_2018.pdf` | Nomoto M et al., Pharmacokinetics, Pharmacodynamics, Pha…, Clinical pharmacology in dr… (2018) | pgx | 8 | [10.1002/cpdd.349](https://doi.org/10.1002/cpdd.349) | [28339166](https://www.ncbi.nlm.nih.gov/pubmed/28339166) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Jenkins_2010.pdf` | Jenkins J et al., Eltrombopag, an oral thrombopoietin rec…, European journal of clinica… (2010) | pgx | 7 | [10.1007/s00228-009-0716-6](https://doi.org/10.1007/s00228-009-0716-6) | [19756558](https://www.ncbi.nlm.nih.gov/pubmed/19756558) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-14 22:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdela_2019 | irrelevant | 0 | 0 | The paper is a review of thrombopoietin receptor agonists (like avatrombopag) for treating thrombocytopenia, not a pharmacokinetic study of the drug thrombopoietin itself. |
| popPK | Abdelmoumen_2021 | irrelevant | 0 | 0 | The paper is a clinical case report on the efficacy of eltrombopag (a thrombopoietin receptor agonist) for inherited thrombocytopenia and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Adrianzen-Herrera_2020 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamic effects (megakaryopoiesis) and safety of a TPO mimetic, not the pharmacokinetic disposition parameters of thrombopoietin itself. |
| popPK | Al-Samkari_2018 | irrelevant | 0 | 0 | The paper is a review of avatrombopag, a TPO receptor agonist, not a pharmacokinetic study of thrombopoietin itself, and no quantitative PK parameters for thrombopoietin are provided. |
| PGx | Aldapt_2026 | not_relevant | 0 | 0 | The paper is a case report on AML treatment and does not report any pharmacogenomic effects on the PK or PD of thrombopoietin. |
| popPK | Araki_2025 | irrelevant | 0 | 0 | The paper investigates the effect of G-CSF on gene-edited hematopoietic stem cells in a xenograft model and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Araki_2025_2 | irrelevant | 0 | 0 | The study focuses on cMPL-targeting immunotoxins for hematopoietic stem cell depletion, not the pharmacokinetics of thrombopoietin itself. |
| popPK | Arefeva_2023 | relevant | 8 | 0 | The paper describes a pharmacokinetic study of romiplostim (a TPO receptor agonist) in rats and monkeys, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Audet_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of cytokine effects on hematopoietic stem cell expansion, not a pharmacokinetic study of thrombopoietin disposition. |
| popPK | Audia_2021 | irrelevant | 0 | 0 | The paper is a review of ITP pathogenesis and treatments, discussing thrombopoietin as a growth factor and TPO-receptor agonists as treatments, but it does not report any quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for thrombopoietin itself. |
| popPK | Audia_2021_2 | irrelevant | 0 | 0 | The paper is a review of emerging therapies for immune thrombocytopenia and does not report any quantitative pharmacokinetic parameters for thrombopoietin. |
| PGx | Barozzi_2026 | not_relevant | 0 | 0 | The paper describes a genetic disorder (GNE-RT) and its pathophysiology, but does not report a pharmacogenomic effect of a specific gene variant on the PK or PD of a thrombopoietin drug. |
| popPK | Barut_2012 | irrelevant | 0 | 0 | The paper studies thyroid dysfunction in hepatitis C patients treated with interferon and ribavirin, and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Bauer_2025 | irrelevant | 0 | 0 | The paper is a software tutorial on modeling delays in NONMEM and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Bauman_2011 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of eltrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself. |
| popPK | Bellanné-Chantelot_2017 | irrelevant | 0 | 0 | The paper is a case report on a genetic mutation (MPL R102P) and reports qualitative/semi-quantitative TPO levels, but does not provide pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin. |
| PGx | Bellucci_2000 | not_relevant | 0 | 0 | The paper is a review of pathophysiology in essential thrombocythemia and does not report pharmacogenomic effects on the PK or PD of thrombopoietin as a drug. |
| popPK | Bender_2015 | irrelevant | 0 | 0 | The paper is a mechanistic study on megakaryocyte development in mice and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Bernstein_2002 | irrelevant | 2 | 0 | The study focuses on pharmacodynamic modeling of TPO regulation and platelet dynamics rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for TPO. |
| popPK | Bodrova_2023 | irrelevant | 0 | 0 | The paper is a review of laboratory markers for platelet production and turnover, not a pharmacokinetic study of thrombopoietin, and contains no quantitative PK parameters. |
| popPK | Boulad_2022 | irrelevant | 0 | 0 | The paper describes a gene therapy trial for beta-thalassemia and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Bunin_2020 | irrelevant | 2 | 2 | The study reports pharmacokinetic parameters (t1/2, Cmax, AUC) for romiplostim, a thrombopoietin receptor agonist, rather than for thrombopoietin itself. |
| PGx | Burkhard_2026 | not_relevant | 0 | 0 | The paper investigates the metabolic effects of thrombopoietin receptor knockout (thrombocytopenia) on glucose tolerance, not the pharmacokinetics or pharmacodynamics of a thrombopoietin drug. |
| popPK | Bussel_2021 | irrelevant | 0 | 0 | The paper is a review of romiplostim (a TPO receptor agonist), not a pharmacokinetic study of thrombopoietin itself, and no quantitative PK parameters for thrombopoietin are provided. |
| popPK | Cao_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of iron and its effects on hematopoiesis, not the pharmacokinetic parameters of thrombopoietin. |
| popPK | Carter_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pitavastatin and eltrombopag, not thrombopoietin. |
| popPK | Casari_2022 | irrelevant | 0 | 0 | The paper is a clinical case report describing the therapeutic use of a thrombopoietin receptor agonist (eltrombopag) and does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Case_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for GW395058, a thrombopoietin receptor agonist, not for thrombopoietin itself. |
| popPK | Cavalca_2017 | irrelevant | 0 | 0 | The study focuses on aspirin pharmacodynamics and platelet renewal, measuring thrombopoietin only as a biomarker of platelet production rather than modeling its pharmacokinetics. |
| popPK | Cerutti_1997 | irrelevant | 0 | 0 | The study reports steady-state serum TPO concentrations in patients with thrombocytosis, not pharmacokinetic disposition parameters (CL, V, ka) from a dosing study. |
| popPK | Chaturvedi_2018 | irrelevant | 0 | 0 | The paper is a clinical review of splenectomy for immune thrombocytopenia and does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Chen_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of platelet activation and signaling, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of hetrombopag (a thrombopoietin receptor agonist), not thrombopoietin itself. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is a review on platelet diagnostics in liver disease and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Cho_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of TPO production by HepG2 cells, not a pharmacokinetic study of TPO disposition. |
| popPK | Choe_2015 | irrelevant | 0 | 0 | The paper is a clinical case report describing an adverse event (rebound thrombocytopenia) and does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin or romiplostim. |
| popPK | Cines_2003 | irrelevant | 0 | 0 | The paper is a review of mechanisms of action in ITP and mentions thrombopoietin only as a therapeutic agent without reporting any quantitative pharmacokinetic parameters. |
| popPK | Clemons_2019 | irrelevant | 0 | 0 | The paper is a review of TPO receptor agonists (lusutrombopag, avatrombopag) and a SYK inhibitor, not a pharmacokinetic study of thrombopoietin itself. |
| popPK | Cohen-Solal_1997 | irrelevant | 0 | 0 | The paper is a review of the biology and physiology of thrombopoietin, discussing mechanisms of action and clearance qualitatively without reporting any quantitative pharmacokinetic parameters (CL, V, t1/2) or compartmental models. |
| popPK | Corman_2010 | irrelevant | 0 | 0 | The paper is a review of eltrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself, and contains no quantitative PK parameters for thrombopoietin. |
| popPK | Cwirla_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and binding affinity of a peptide agonist, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin itself. |
| popPK | Danish_2010 | irrelevant | 0 | 0 | The paper is a review of eltrombopag (a thrombopoietin mimetic), not a pharmacokinetic study of thrombopoietin itself, and contains no quantitative PK parameters. |
| popPK | DiPersio_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gemtuzumab ozogamicin (GO) in the context of gene-edited cell transplantation, not thrombopoietin. |
| popPK | Ding_2018 | irrelevant | 0 | 0 | The study investigates the mechanism of action of D-dencichine on thrombopoiesis and mentions thrombopoietin only as a hematopoietic factor whose levels are modulated, without reporting any pharmacokinetic parameters for thrombopoietin itself. |
| popPK | Dionisi_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of eltrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself. |
| popPK | Dong-Feng_2014 | irrelevant | 0 | 0 | The study investigates the TPO/c-MPL signaling pathway in leukemia cells and measures TPO levels via ELISA, but does not report pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin as a drug. |
| popPK | Dower_1998 | irrelevant | 0 | 0 | The paper describes in vitro binding and functional assays for peptide agonists of the thrombopoietin receptor, not the pharmacokinetics of thrombopoietin itself. |
| popPK | Du_2023 | irrelevant | 0 | 0 | The paper is a cost-utility analysis of thrombopoietin receptor agonists and does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Duffy_2001 | irrelevant | 0 | 0 | The paper describes the identification of nonpeptidyl thrombopoietin mimics and their pharmacodynamic activity (EC50) in cell assays, but does not report pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin itself. |
| popPK | Duntas_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of selenomethionine, not thrombopoietin. |
| popPK | Długosz-Danecka_2019 | irrelevant | 0 | 0 | The paper is a review of avatrombopag (a TPO-receptor agonist) for ITP, not a pharmacokinetic study of thrombopoietin itself, and contains no quantitative PK parameters. |
| PGx | El-Kassar_1998 | not_relevant | 0 | 0 | The paper investigates clonality and TPO levels in essential thrombocythemia but does not report pharmacogenomic effects on the PK or PD of a drug. |
| PGx | Fan_2020 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety of eltrombopag in aplastic anemia but does not investigate the impact of genetic variants on its pharmacokinetics or pharmacodynamics. |
| popPK | Fan_2022 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Fan_2023 | relevant | 8 | 2 | The study develops a PK-PD model for romiplostim (a TPO receptor agonist) in rats, but the specific numeric parameter values (CL, V, ka) are not present in the provided text, likely residing in tables or figures not included. |
| popPK | Fan_2023_2 | irrelevant | 2 | 2 | The study focuses on erythropoietin (rHuEPO) and romiplostim (a TPO receptor agonist), not thrombopoietin itself; while romiplostim PK parameters are listed, they are for a different drug entity than the subject "thrombopoietin". |
| popPK | Farrell_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eltrombopag, not thrombopoietin. |
| popPK | Favale_2016 | irrelevant | 0 | 0 | The paper investigates the mechanism of a receptor mutation (MPL P106L) and its effect on thrombopoietin signaling and clearance in a disease context, but it does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin as a drug. |
| popPK | Fielder_1997 | irrelevant | 1 | 0 | The study is an in vitro mechanistic investigation of receptor binding and degradation, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Folman_2001 | irrelevant | 2 | 0 | The study analyzes TPO levels in patients receiving platelet transfusions to understand platelet-mediated clearance, but it does not report quantitative pharmacokinetic parameters (CL, V, ka) for thrombopoietin as a dosed drug. |
| PGx | Fukada_2005 | not_relevant | 0 | 0 | The paper identifies a salmon somatolactin receptor and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thrombopoietin. |
| popPK | Glembotsky_2010 | irrelevant | 0 | 0 | The study focuses on MPL mutation screening and receptor signaling in platelets, not on the pharmacokinetic disposition parameters of thrombopoietin. |
| popPK | González-Porras_2019 | irrelevant | 2 | 1 | This is a clinical review of switching between TPO receptor agonists (eltrombopag and romiplostim) for ITP, not a pharmacokinetic study of thrombopoietin itself; it only mentions half-lives of the agonists in passing without providing full PK parameters (CL, V, etc.) for thrombopoietin. |
| popPK | Grace_2025 | irrelevant | 0 | 0 | The study evaluates avatrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself, and the provided text contains no quantitative PK parameters. |
| popPK | Greenman_2025 | irrelevant | 0 | 0 | The paper investigates the immunological role of platelets in schistosomiasis and mentions TPO levels qualitatively, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin. |
| popPK | Grove_2012 | irrelevant | 0 | 0 | The paper focuses on the antiplatelet effect of aspirin and platelet turnover, mentioning thrombopoietin only as a determinant of platelet turnover, not as a subject drug for PK analysis. |
| popPK | Grozovsky_2015 | irrelevant | 0 | 0 | The paper is a review of platelet clearance mechanisms and thrombopoietin regulation, containing no quantitative pharmacokinetic parameters or disposition data for thrombopoietin. |
| popPK | Gutti_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a plant extract's effect on megakaryocyte differentiation, not a pharmacokinetic study of thrombopoietin. |
| popPK | Götz_2025 | irrelevant | 0 | 0 | The study models platelet reconstitution kinetics after stem cell transplantation, not the pharmacokinetics of the drug thrombopoietin. |
| popPK | Hamada_2018 | irrelevant | 0 | 0 | The study measures plasma TPO concentrations in CML patients to assess the effect of TKIs on TPO levels, but does not report pharmacokinetic parameters (CL, V, t1/2) for TPO as a dosed drug. |
| popPK | Han_2026 | irrelevant | 0 | 0 | The paper describes a genetic mouse model of TPO deficiency and its hematological phenotype, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for TPO. |
| popPK | Harker_1996 | irrelevant | 2 | 0 | The study characterizes dose-response effects on platelet production and function in baboons, but the provided evidence does not contain specific quantitative pharmacokinetic parameters (CL, V, t1/2) for the drug. |
| popPK | Hayes_2007 | irrelevant | 0 | 0 | The paper is a case report on tracheopathia osteoplastica and contains no pharmacokinetic data for thrombopoietin. |
| popPK | Hayes_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for eltrombopag (a thrombopoietin receptor agonist), not for thrombopoietin itself. |
| PGx | Hernández-Sánchez_2020 | not_relevant | 0 | 0 | The paper analyzes gene expression changes induced by eltrombopag treatment (drug effect on genes) rather than how genetic variants affect the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Hillier_2026 | irrelevant | 0 | 0 | The paper is a review of the immunopathology of immune thrombocytopenia and does not report quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Hoffmeister_2016 | irrelevant | 0 | 0 | The paper is a review of platelet clearance mechanisms and thrombopoietin production, not a pharmacokinetic study reporting quantitative disposition parameters for thrombopoietin. |
| popPK | Hong_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of signal transduction (PKC activation) and does not report pharmacokinetic parameters. |
| popPK | Hou_1998 | irrelevant | 0 | 0 | The paper describes in vitro protein expression and structure-function mutagenesis studies, not pharmacokinetic disposition parameters. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a computational method for processing DNA-encoded library data and mentions the thrombopoietin receptor only as a target for algorithm validation, containing no pharmacokinetic data. |
| popPK | Igdoura_2017 | irrelevant | 0 | 0 | The paper is a review of asialoglycoprotein receptors and atherosclerosis, mentioning thrombopoietin only as a hepatic product induced by platelet clearance, without reporting any pharmacokinetic parameters for thrombopoietin. |
| popPK | Inagaki_2004 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action of a TPO mimetic (JTZ-132) rather than the pharmacokinetic disposition parameters of thrombopoietin itself. |
| PGx | Incalcaterra_2004 | not_relevant | 0 | 0 | The paper discusses genetic risk factors for myocardial infarction and mentions associations between thrombopoietin gene polymorphisms and disease risk, but it does not report pharmacokinetic or pharmacodynamic parameters of thrombopoietin as a drug. |
| popPK | Ishibashi_1989 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of Interleukin-6 (IL-6) as a thrombopoietic factor, not the pharmacokinetics of the drug thrombopoietin. |
| popPK | Iskandar_2025 | irrelevant | 0 | 0 | The study is a computational drug repurposing analysis for tuberculosis targeting Ag85 proteins, and does not report pharmacokinetic parameters for thrombopoietin. |
| PGx | Jenkins_2010 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (CYP450 inhibition) of eltrombopag in healthy men, not the effect of a gene variant or genotype on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Jian_2025 | irrelevant | 0 | 0 | The study focuses on teicoplanin, not thrombopoietin. |
| popPK | Kabaya_1996 | irrelevant | 0 | 0 | The study reports pharmacodynamic effects (platelet counts, marrow cell changes) of pegylated thrombopoietin in mice, but contains no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Kalmaz_1985 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of thrombopoietin's effect on megakaryocyte production, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Kalmer_2026 | not_relevant | 0 | 0 | The paper investigates the role of TYK2 signaling in CALR-mutant myeloproliferative neoplasms and the efficacy of the TYK2 inhibitor deucravacitinib, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thrombopoietin. |
| popPK | Karakas_2021 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism of thrombopoietin production and regulation, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Karakas_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on the role of Kupffer cells in TPO generation and does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin. |
| popPK | Karakuş_2002 | irrelevant | 0 | 0 | The study measures circulating thrombopoietin concentrations in patients with thrombocytosis for diagnostic purposes, rather than reporting pharmacokinetic disposition parameters (CL, V, t1/2) for thrombopoietin as a dosed drug. |
| popPK | Katsube_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lusutrombopag, a thrombopoietin receptor agonist, not for the drug thrombopoietin itself. |
| popPK | Katsube_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lusutrombopag, a thrombopoietin receptor agonist, not for thrombopoietin itself. |
| popPK | Katsube_2019_2 | irrelevant | 0 | 0 | The study investigates lusutrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself. |
| popPK | Katsube_2020 | irrelevant | 2 | 3 | The study evaluates lusutrombopag (a TPO receptor agonist), not thrombopoietin itself, and reports only non-compartmental PK parameters (Cmax, AUC, CL/F) for the agonist rather than a compartmental model for TPO. |
| popPK | Kawaguchi_2012 | irrelevant | 0 | 0 | The study evaluates eltrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself, and reports PK parameters for eltrombopag. |
| popPK | Kawasaki_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of megakaryocyte progenitor sensitivity to thrombopoietin, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kheifetz_2019 | relevant | 8 | 2 | The paper presents a mechanistic model of thrombopoiesis that explicitly includes a pharmacokinetic sub-model for pegylated thrombopoietin (TPO) with defined compartments and parameters, but the specific numeric values for these PK parameters are located in the Supplementary Appendices (S2, S3) which are not provided in the evidence. |
| PGx | Kim_2026 | not_relevant | 0 | 0 | The paper investigates the effect of engineered protein variants (EBP length) on pharmacokinetics and pharmacodynamics, not the effect of human genetic variants (pharmacogenomics) on drug response. |
| popPK | Krause_2007 | irrelevant | 0 | 0 | The paper describes the design and functional activity (EC50, colony formation) of thrombopoietin mimetic peptides, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin itself. |
| popPK | Krzyzanski_1999 | irrelevant | 2 | 0 | The paper focuses on pharmacodynamic models for cell production (platelets) in response to thrombopoietin, not on the quantitative pharmacokinetic disposition parameters (CL, V, etc.) of thrombopoietin itself. |
| popPK | Krzyzanski_2013 | irrelevant | 0 | 0 | The study models the pharmacokinetics of romiplostim (a thrombopoietin receptor agonist), not thrombopoietin itself. |
| popPK | Krzyzanski_2015 | irrelevant | 2 | 0 | The study focuses on a pharmacodynamic model of endogenous thrombopoietin (eTPO) in mice, not the pharmacokinetics of exogenous thrombopoietin, and no quantitative PK parameters (CL, V, etc.) for the drug are reported. |
| popPK | Labanca_2025 | irrelevant | 0 | 0 | The paper is a review of rilzabrutinib (a BTK inhibitor) for ITP, and thrombopoietin is only mentioned as a comparator class, with no PK parameters reported. |
| popPK | Lambert_2016 | irrelevant | 0 | 0 | The paper is a review of eltrombopag (a thrombopoietin receptor agonist), not a pharmacokinetic study of thrombopoietin itself, and contains no quantitative PK parameters. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper is a methodological study on optimization algorithms for pharmacometric modeling and does not report specific pharmacokinetic parameters for thrombopoietin. |
| popPK | Leung_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ruxolitinib, not thrombopoietin, and only mentions thrombopoietin as a reference for the inhibitory concentration of STAT3 phosphorylation. |
| PGx | Levine_2006 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of myeloproliferative disorders and the role of JAK2/MPL mutations in signaling, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thrombopoietin as a drug. |
| popPK | Li_2002 | irrelevant | 0 | 0 | The study focuses on the expression and biological activity of TPO mimetic peptide chimeras, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin itself. |
| popPK | Li_2003 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro/in vivo activity (platelet count) of TPO-mimic peptides, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin itself. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The paper is a review of platelet life cycle and clearance mechanisms, not a pharmacokinetic study of thrombopoietin, and contains no quantitative PK parameters. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper is a review of the pathophysiology of immune thrombocytopenia and does not report quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of hetrombopag and cyclosporine, not thrombopoietin. |
| popPK | Liebman_2007 | irrelevant | 0 | 0 | The text is a review of immune thrombocytopenias and does not contain any pharmacokinetic data or quantitative disposition parameters for thrombopoietin. |
| popPK | Liem-Moolenaar_2008 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of RWJ-800088, a thrombopoietin mimetic peptide, not thrombopoietin itself. |
| popPK | Liesveld_2013 | irrelevant | 0 | 0 | The study investigates eltrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself, and no PK parameters for thrombopoietin are reported. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for avatrombopag (a thrombopoietin receptor agonist), not for thrombopoietin itself. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of venetoclax, not thrombopoietin. |
| PGx | Lorenz_2017 | not_relevant | 0 | 0 | The paper studies the physiological effects of a genetic mutation (c-MPL knockout) on platelet biology, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Lu_2022 | irrelevant | 0 | 0 | The study focuses on avatrombopag, not thrombopoietin, and does not report quantitative PK parameters for thrombopoietin. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The study focuses on the immunological role of platelets and EGFR in sepsis, using thrombopoietin only as a tool to increase platelet counts, and does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Maddela_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eltrombopag (a thrombopoietin receptor agonist), not thrombopoietin itself. |
| PGx | Marano_2018 | not_relevant | 5 | 2 | The paper reports a case of toxicity associated with specific genotypes but does not provide quantitative pharmacokinetic or pharmacodynamic effect sizes or fitted parameters for the gene-drug interaction. |
| popPK | Marín-Quílez_2023 | irrelevant | 0 | 0 | The paper is a review on glycosylation and platelet clearance mechanisms, mentioning thrombopoietin only as a signaling molecule, and does not report any quantitative pharmacokinetic parameters (CL, V, etc.) for thrombopoietin. |
| PGx | Marín-Quílez_2023 | not_relevant | 0 | 0 | The paper describes inherited thrombocytopenia caused by glycosylation gene variants affecting platelet biology and TPO signaling, but it does not report a pharmacogenomic effect on the PK or PD of a specific thrombopoietin drug. |
| popPK | McDonald_1975 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thrombopoietin production by kidney cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | McDonald_1976 | irrelevant | 0 | 0 | The study compares assays for thrombopoiesis (platelet size, count, 35S incorporation) and does not report pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin. |
| popPK | McDonald_1987 | irrelevant | 0 | 0 | The paper describes the purification and quantification of thrombopoietin (TSF) activity in vitro, not its pharmacokinetic disposition parameters (CL, V, t1/2) in a biological system. |
| popPK | Mehta_1998 | irrelevant | 0 | 0 | The paper is a review of haematological disorders in liver disease and mentions thrombopoietin only as a cytokine involved in pathophysiology, without reporting any quantitative pharmacokinetic parameters. |
| PGx | Metcalf_2005 | not_relevant | 0 | 0 | The paper describes a genetic mutation (c-Myb) causing TPO-independent thrombocytosis, which is a disease mechanism study rather than a pharmacogenomic analysis of how a variant alters the PK/PD of thrombopoietin as a therapeutic agent. |
| popPK | Mingot-Castellano_2022 | irrelevant | 0 | 0 | The paper is a review of novel therapies for ITP and does not report original quantitative pharmacokinetic parameters for thrombopoietin. |
| PGx | Minguez_2014 | not_relevant | 0 | 0 | The paper reports on HCV treatment outcomes and mentions the use of thrombopoietin-receptor agonists for adverse events, but does not report pharmacogenomic effects on the PK or PD of thrombopoietin itself. |
| popPK | Mitchell_2025 | irrelevant | 0 | 0 | The paper investigates the long-term effects of chemotherapy on blood cell mutation burdens and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Miyamoto_2024 | irrelevant | 0 | 0 | The study analyzes autoantibody profiles in IVIg preparations and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Morodomi_2020 | irrelevant | 0 | 0 | The study focuses on the mechanisms of antibody-induced thrombocytopenia and reports TPO mRNA upregulation, but does not provide quantitative pharmacokinetic parameters (CL, V, etc.) for thrombopoietin. |
| PGx | Mosca_2021 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of Interferon alpha (IFNα) on hematopoietic stem cells, not the pharmacokinetics or pharmacodynamics of thrombopoietin. |
| popPK | Moulis_2014 | irrelevant | 0 | 0 | The study is a pharmacovigilance assessment of adverse drug reactions for thrombopoietin receptor agonists, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Murray_1998 | irrelevant | 0 | 0 | The study measures endogenous Tpo levels and in vitro biological effects on megakaryocytes, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| PGx | Nakamura_2026 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety of a drug combination but does not investigate the impact of specific gene variants on the pharmacokinetics or pharmacodynamics of thrombopoietin or eltrombopag. |
| popPK | Nesbitt_2025 | irrelevant | 0 | 0 | The study focuses on a small molecule BLVRB inhibitor and its effect on megakaryocytopoiesis, not on the pharmacokinetic parameters of thrombopoietin itself. |
| popPK | Nishimaki_1999 | irrelevant | 0 | 0 | The paper is an in-vitro study on vitamin K2-induced apoptosis in a cell line, where thrombopoietin is only mentioned as a growth factor used to accelerate cell growth, not as the subject of a pharmacokinetic study. |
| popPK | Nomoto_2018 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of avatrombopag, not thrombopoietin, which is only mentioned as a covariate in the PK/PD model. |
| PGx | Nomoto_2018 | not_relevant | 0 | 0 | The paper analyzes population PK/PD of avatrombopag and the impact of CYP inhibitors, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Nomoto_2018_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of avatrombopag (a thrombopoietin receptor agonist), not the pharmacokinetics of thrombopoietin itself. |
| PGx | Nomoto_2018_2 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (CYP inhibitors/inducers) rather than pharmacogenomic effects of gene variants on PK/PD. |
| popPK | Nomura_2016 | irrelevant | 0 | 0 | The paper is a review of ITP diagnosis and treatment that mentions thrombopoietin receptor agonists but does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for thrombopoietin. |
| popPK | Oliva_2017 | irrelevant | 0 | 0 | The study evaluates eltrombopag (a thrombopoietin receptor agonist) for efficacy in MDS, not the pharmacokinetics of thrombopoietin itself, and explicitly states PK results will be reported later. |
| popPK | Ouweneel_2019 | irrelevant | 0 | 0 | The study investigates the mechanism of thrombopoietin's effect on megakaryopoiesis in mice and does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for thrombopoietin itself. |
| popPK | Pal_2024 | irrelevant | 0 | 0 | The paper is a review of JAK inhibitors and mentions thrombopoietin only as a cytokine in the JAK-STAT pathway, not as the subject of a pharmacokinetic study. |
| popPK | Paulus_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of megakaryocyte progenitor responsiveness to thrombopoietin, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Peng_1996 | irrelevant | 0 | 0 | The study focuses on platelet function and thrombopoietic effects (platelet counts) rather than the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin itself. |
| popPK | Perez_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic (platelet count) response to romiplostim, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin. |
| popPK | Perreault_2009 | irrelevant | 0 | 0 | The paper is a review of romiplostim (a thrombopoietin receptor agonist), not a pharmacokinetic study of thrombopoietin itself, and contains no quantitative PK parameters for thrombopoietin. |
| popPK | Petrov_2025 | irrelevant | 2 | 0 | The paper describes an in silico trial design for a biosimilar efficacy study and does not report original quantitative PK parameter values (CL, V, etc.) for thrombopoietin in the provided evidence. |
| popPK | Plo_2017 | irrelevant | 0 | 0 | The paper is a review of genetic alterations in the TPO/MPL/JAK2 axis and does not report any quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Pradella_2011 | irrelevant | 0 | 0 | The study measures plasma TPO concentrations as a biomarker for platelet production in liver cirrhosis, but does not report pharmacokinetic parameters (CL, V, t1/2) for exogenous thrombopoietin dosing. |
| popPK | Pulanic_2009 | irrelevant | 0 | 0 | The paper is a review of thrombocytopenia in cGVHD and does not report any quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Punt_2021 | irrelevant | 0 | 0 | The study focuses on food additives (methylparaben, gallates) and does not involve thrombopoietin. |
| popPK | Pérez-Ruixo_2016 | irrelevant | 0 | 0 | The study models platelet count dynamics in response to oxaliplatin and surgery, not the pharmacokinetics of thrombopoietin. |
| popPK | Rani_2021 | irrelevant | 0 | 0 | The study investigates the mechanisms of thrombocytopenia in a mouse model of visceral leishmaniasis and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thrombopoietin. |
| popPK | Rank_2010 | irrelevant | 0 | 0 | The paper is a review of ITP management and TPO receptor agonists, containing no quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Rashid_2022 | irrelevant | 0 | 0 | The paper is a review of E. coli-produced antibodies and does not report quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Rommel_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on hematopoiesis and influenza infection in mice, not a pharmacokinetic study of thrombopoietin. |
| popPK | Rosenberg_2003 | irrelevant | 0 | 0 | The paper is a review discussing the immunogenicity of biological therapeutics and mentions thrombopoietin only in the context of immune-mediated thrombocytopenia, without reporting any quantitative pharmacokinetic parameters. |
| popPK | Royer_2005 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on receptor localization and stability, not a pharmacokinetic study reporting quantitative disposition parameters for thrombopoietin. |
| popPK | Schramm_2025 | irrelevant | 0 | 0 | The study investigates platelet desialylation and immune mechanisms in ITP, using thrombopoietin levels only as a clinical biomarker/comparator, not as a subject for pharmacokinetic modeling. |
| PGx | Semple_2026 | not_relevant | 0 | 0 | The paper discusses the pathophysiology of ITP and mentions thrombopoietin signaling defects, but it does not report a pharmacogenomic effect on the PK or PD of a specific thrombopoietin drug. |
| popPK | Sheng_2022 | irrelevant | 0 | 0 | The study reports that serum concentrations were below the quantization limit, so no quantitative pharmacokinetic parameters (CL, V, t1/2) are available. |
| popPK | Shimizu_2021 | irrelevant | 0 | 0 | The study models platelet counts and thrombopoiesis dynamics, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug thrombopoietin itself. |
| popPK | Shreiner_1970 | irrelevant | 0 | 0 | The study is a bioassay for thrombopoietic activity in plasma using selenomethionine incorporation in rabbits, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for thrombopoietin. |
| popPK | Singh_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-androstenediol, not thrombopoietin, which is only mentioned as a cytokine measured in response to irradiation. |
| popPK | Sobrino_2023 | irrelevant | 0 | 0 | The paper describes a gene therapy clinical trial for chronic granulomatous disease and does not report pharmacokinetic parameters for thrombopoietin. |
| popPK | Son_2019 | irrelevant | 0 | 0 | The paper is a clinical case report on acquired amegakaryocytic thrombocytopenia and does not contain any pharmacokinetic data or disposition parameters for thrombopoietin. |
| popPK | Soto_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of abrocitinib and its pharmacodynamic effect on platelets, not the pharmacokinetics of thrombopoietin. |
| PGx | Spivak_2003 | not_relevant | 0 | 0 | The paper discusses Mpl receptor variants in the context of disease pathogenesis and diagnosis, not the pharmacokinetics or pharmacodynamics of thrombopoietin as a therapeutic drug. |
| popPK | Stivala_2013 | irrelevant | 0 | 0 | The study investigates the effect of dietary alpha-linolenic acid on platelet count and clearance in mice, and while thrombopoietin levels are mentioned as unchanged, no pharmacokinetic parameters (CL, V, etc.) for thrombopoietin are reported. |
| popPK | Sušjan-Leite_2026 | irrelevant | 0 | 0 | The paper is a review of small activating RNAs (saRNAs) and does not contain any pharmacokinetic data for thrombopoietin. |
| popPK | Swan_2021 | irrelevant | 0 | 0 | The paper is a review of thrombosis in immune thrombocytopenia and does not report quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Takeuchi_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of eltrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself. |
| popPK | Takeuchi_2014 | irrelevant | 0 | 0 | The study focuses on eltrombopag (a thrombopoietin receptor agonist) and its interaction with rosuvastatin, not the pharmacokinetics of thrombopoietin itself. |
| PGx | Tang_2026 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (voriconazole and selpercatinib) causing thrombocytopenia, not a pharmacogenomic effect on the PK/PD of thrombopoietin. |
| popPK | Terrault_2014 | irrelevant | 0 | 0 | The study is a Phase II clinical trial evaluating the efficacy and safety of avatrombopag (a thrombopoietin receptor agonist) on platelet counts, and it does not report pharmacokinetic parameters (CL, V, etc.) for thrombopoietin itself. |
| popPK | Tillmann_2009 | irrelevant | 0 | 0 | The paper is a review discussing the clinical use of thrombopoietin mimetics (eltrombopag) for thrombocytopenia in hepatitis C, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thrombopoietin itself. |
| popPK | Tillmann_2010 | irrelevant | 0 | 0 | The paper is a review discussing the clinical use of thrombopoietin mimetics (specifically eltrombopag) for thrombocytopenia in liver disease and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thrombopoietin. |
| popPK | Udvardy_2022 | irrelevant | 0 | 0 | The paper is a review of treatment paradigms for immune thrombocytopenia and does not report any quantitative pharmacokinetic parameters for thrombopoietin. |
| popPK | Uto_2015 | irrelevant | 0 | 0 | The study is a retrospective clinical analysis of eltrombopag (a TPO-receptor agonist) efficacy in ITP patients, not a pharmacokinetic study of thrombopoietin itself, and contains no PK parameter values. |
| popPK | Vainchenker_2013 | irrelevant | 0 | 0 | The paper is a review of megakaryopoiesis and thrombopoietin biology, containing no quantitative pharmacokinetic parameters or disposition data. |
| popPK | Vicente-Ayuso_2017 | irrelevant | 0 | 0 | The study focuses on platelet immunophenotyping and qualitative alterations in hemato-oncologic patients, not on the pharmacokinetic disposition parameters (CL, V, etc.) of thrombopoietin. |
| popPK | Vincken_2017 | irrelevant | 0 | 0 | The paper studies thyroid function in liver cirrhosis and does not involve thrombopoietin pharmacokinetics. |
| popPK | Virk_2021 | irrelevant | 0 | 0 | The paper is a review of avatrombopag (a TPO receptor agonist), not the drug thrombopoietin itself, and contains no quantitative PK parameters for thrombopoietin. |
| popPK | Wang_2004 | irrelevant | 0 | 0 | The study evaluates AMG 531, a thrombopoietin receptor ligand (agonist), not thrombopoietin itself, and no quantitative PK parameters for thrombopoietin are reported. |
| popPK | Wang_2005 | irrelevant | 0 | 0 | The study investigates the biological activity of anagrelide and its metabolites in vitro, with thrombopoietin used only as a stimulant for cell growth, not as the subject of pharmacokinetic analysis. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of romiplostim (a thrombopoietin mimetic), not thrombopoietin itself. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study investigates hetrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself. |
| popPK | Wang_2020_2 | irrelevant | 0 | 0 | The study investigates hetrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself. |
| popPK | Wang_2020_3 | irrelevant | 0 | 0 | The study analyzes lusutrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of voriconazole, not thrombopoietin. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for voriconazole, not thrombopoietin. |
| PGx | Wen_2025 | not_relevant | 0 | 0 | The paper is a review of telomere biology disorders and general treatment options, not a study reporting specific pharmacogenomic effects on thrombopoietin PK/PD parameters. |
| popPK | Wenzel_2012 | irrelevant | 0 | 0 | The study measures in vitro TPO clearance by platelets in blood products, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thrombopoietin as a drug in a biological system. |
| popPK | Williams_2009 | irrelevant | 0 | 0 | The study investigates eltrombopag, a thrombopoietin receptor agonist, not thrombopoietin itself. |
| popPK | Wire_2014 | irrelevant | 0 | 0 | The study evaluates eltrombopag (a thrombopoietin receptor agonist), not thrombopoietin itself, and reports no quantitative PK parameters for thrombopoietin. |
| popPK | Wojciechowski_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of abrocitinib, not thrombopoietin. |
| popPK | Wolschke_2017 | irrelevant | 0 | 0 | The paper is a clinical study on molecular residual disease in myelofibrosis patients and does not report any pharmacokinetic parameters for thrombopoietin. |
| popPK | Xie_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hetrombopag (a thrombopoietin receptor agonist), not the pharmacokinetics of thrombopoietin itself. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The study investigates the mechanism of thrombopoietin production and regulation (hepatic transcription) rather than its pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Xu_2019 | irrelevant | 0 | 0 | The paper is a review of avatrombopag (a TPO receptor agonist), not a pharmacokinetic study of thrombopoietin itself, and contains no quantitative PK parameters for thrombopoietin. |
| popPK | Yamazaki_2019 | irrelevant | 0 | 0 | The study evaluates eltrombopag (a thrombopoietin-receptor agonist), not thrombopoietin itself, and the provided text does not contain quantitative PK parameters for thrombopoietin. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The paper discusses romiplostim (a thrombopoietin receptor agonist) rather than the drug thrombopoietin itself, and contains no quantitative PK parameter values. |
| popPK | Yang_2017 | irrelevant | 0 | 0 | The study evaluates eltrombopag (a thrombopoietin receptor agonist), not thrombopoietin itself, and does not report quantitative PK parameters for thrombopoietin. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The study investigates hetrombopag, a thrombopoietin receptor agonist, not the drug thrombopoietin itself. |
| popPK | Yassin_2023 | irrelevant | 2 | 1 | The paper is a narrative review of thrombopoietin-receptor agonists (romiplostim, eltrombopag, avatrombopag) rather than a study of thrombopoietin itself, and it lacks quantitative PK parameters (CL, V, Q) for the subject drug. |
| popPK | Youssef_2026 | irrelevant | 0 | 0 | The paper is a review on pharmacovigilance in cell and gene therapy and does not contain any pharmacokinetic data for thrombopoietin. |
| popPK | Zhao_2026 | irrelevant | 2 | 0 | The study reports pharmacodynamic endpoints (platelet counts) and half-lives of TPO mimetic fusion proteins, not quantitative pharmacokinetic disposition parameters (CL, V, Q) for thrombopoietin itself. |
| popPK | Zheng_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetics for hetrombopag, a TPO receptor agonist, not for thrombopoietin itself. |
| popPK | Zou_2022 | relevant | 8 | 0 | The study reports pharmacokinetic (PK) parameters for thrombopoietin in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Zou_2024 | irrelevant | 0 | 0 | The study focuses on the efficacy and mechanism of TPO/EPO combination therapy for anemia, not on the pharmacokinetic disposition parameters (CL, V, etc.) of thrombopoietin. |
| popPK | de_1999 | irrelevant | 2 | 1 | The study reports pharmacokinetics for GW395058, a thrombopoietin receptor agonist/mimetic, not the drug thrombopoietin itself. |
| popPK | van_2023 | irrelevant | 0 | 0 | The study evaluates the procoagulant state and platelet function in ITP patients treated with eltrombopag, a thrombopoietin receptor agonist, rather than reporting pharmacokinetic parameters for thrombopoietin itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthrombopoietin%5D&amp;body=Drug%3A%20thrombopoietin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thrombopoietin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
