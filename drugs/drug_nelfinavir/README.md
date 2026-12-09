<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;nelfinavir&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nelfinavir_Hirt2007_reference&quot;,&quot;label&quot;:&quot;Hirt_2007_PAGE_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nelfinavir/Nelfinavir_Hirt2007_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# nelfinavir

- **generic name:** nelfinavir
- **ATC codes:** `J05AE04`
- **DrugBank:** [DB00220](https://go.drugbank.com/drugs/DB00220) · **PubChem:** [CID 64143](https://pubchem.ncbi.nlm.nih.gov/compound/64143)
- **molar mass:** 567.782 g/mol (C32H45N3O4S) — DrugBank
- **groups:** approved, investigational

## About

Nelfinavir is a protease inhibitor used to treat HIV infections. It is taken by mouth in tablet form.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q423366](https://www.wikidata.org/wiki/Q423366), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| nelfinavir | parent | 567.782 | C32H45N3O4S | DrugBank | [64143](https://pubchem.ncbi.nlm.nih.gov/compound/64143) | Crommentuyn_2006, Hirt_2005_PAGE, Hirt_2006, Hirt_2006_2, Hirt_2007, Hirt_2007_PAGE_2 |
| M8 | metabolite | 583.788 | C32H45N3O5S | PubChem | [475066](https://pubchem.ncbi.nlm.nih.gov/compound/475066) | Hirt_2005_PAGE, Hirt_2006, Hirt_2006_2, Hirt_2007_PAGE_2 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Hirt_2005_PAGE · CL ·/kg</text><circle cx="473.1" cy="30.0" r="4" fill="#ef6c00"><title>Hirt_2005_PAGE · CL ·/kg: 64.4 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Hirt_2006_2 · CL ·/kg</text><circle cx="474.8" cy="46.0" r="4" fill="#ef6c00"><title>Hirt_2006_2 · CL ·/kg: 65.1 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Hirt_2006_2 · V ·/kg</text><circle cx="429.4" cy="30.0" r="4" fill="#ef6c00"><title>Hirt_2006_2 · V ·/kg: 483 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Hirt_2005_PAGE · V ·/kg</text><circle cx="437.9" cy="46.0" r="4" fill="#ef6c00"><title>Hirt_2005_PAGE · V ·/kg: 511 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q370 — no SI value to build from</sub> | [Hirt_2005_PAGE_reference](drugs/drug_nelfinavir/Nelfinavir_Hirt2005_reference.md) | — | parent + metabolite (no model) | 5 | Hirt et al., Age-related effects on nelfinavir – M8…, PAGE (2005) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_m8</sub> | [Hirt_2006_2_nlmixr2lib](drugs/drug_nelfinavir/Nelfinavir_Hirt2006v2_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hirt D et al., Age-related effects on nelfinavir and M…, Antimicrobial agents and ch… (2006) | [10.1128/AAC.50.3.910-916.2006](https://doi.org/10.1128/AAC.50.3.910-916.2006) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q370 — no SI value to build from</sub> | [↳ reference](drugs/drug_nelfinavir/Nelfinavir_Hirt2006v2_reference.md) | — | parent + metabolite (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states mother_m8, cord_n, cord_m8, af_n, af_m8</sub> | [Hirt_2007_nlmixr2lib](drugs/drug_nelfinavir/Nelfinavir_Hirt2007_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hirt (2007) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Crommentuyn_2006_reference](drugs/drug_nelfinavir/Nelfinavir_Crommentuyn2006_reference.md) | — | 1-compartment (no model) | 2 | Crommentuyn KM et al., Population pharmacokinetics and pharmac…, The Pediatric infectious di… (2006) | [10.1097/01.inf.0000215242.70300.95](https://doi.org/10.1097/01.inf.0000215242.70300.95) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Hirt_2006_reference](drugs/drug_nelfinavir/Nelfinavir_Hirt2006_reference.md) | — | parent + metabolite (no model) | 8 | Hirt D et al., Pregnancy-related effects on nelfinavir…, Antimicrobial agents and ch… (2006) | [10.1128/AAC.01596-05](https://doi.org/10.1128/AAC.01596-05) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Hirt_2007_PAGE_2_reference](drugs/drug_nelfinavir/Nelfinavir_Hirt2007_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 | D. Hirt et al., Effect of CYP2C19 polymorphism on nelfi…, PAGE (2007) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Jackson_2000_reference](drugs/drug_nelfinavir/Nelfinavir_Jackson2000_reference.md) | — | 1-compartment (no model) | 0 | Jackson KA et al., A population pharmacokinetic analysis o…, Antimicrobial agents and ch… (2000) | [10.1128/AAC.44.7.1832-1837.2000](https://doi.org/10.1128/AAC.44.7.1832-1837.2000) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mathôt_2000_PAGE_reference](drugs/drug_nelfinavir/Nelfinavir_Matht2000PAGE_reference.md) | — | 1-compartment (no model) | 0 | R.A.A. Mathôt et al., Population Pharmacokinetics Of Nelfinav…, PAGE (2000) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gidari_2022_PFU_mL](drugs/drug_nelfinavir/pd_Gidari_2022_PFU_mL.md) | Viral titer (plaque-forming units) of SARS-CoV-2 strain 20A.EU1 ← nelfinavir · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Nelfinavir: An Old Ally in the COVID-19…, Microorganisms (2022) | [10.3390/microorganisms10122471](https://doi.org/10.3390/microorganisms10122471) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gidari_2022_PFU_mL_2](drugs/drug_nelfinavir/pd_Gidari_2022_PFU_mL_2.md) | Viral titer (plaque-forming units) of SARS-CoV-2 strain B.1.1.7 ← nelfinavir · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Nelfinavir: An Old Ally in the COVID-19…, Microorganisms (2022) | [10.3390/microorganisms10122471](https://doi.org/10.3390/microorganisms10122471) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gidari_2022_PFU_mL_3](drugs/drug_nelfinavir/pd_Gidari_2022_PFU_mL_3.md) | Viral titer (plaque-forming units) of SARS-CoV-2 strain P.1 ← nelfinavir · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Nelfinavir: An Old Ally in the COVID-19…, Microorganisms (2022) | [10.3390/microorganisms10122471](https://doi.org/10.3390/microorganisms10122471) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gidari_2022_PFU_mL_4](drugs/drug_nelfinavir/pd_Gidari_2022_PFU_mL_4.md) | Viral titer (plaque-forming units) of SARS-CoV-2 strain B.1.617.2 ← nelfinavir · direct sigmoid Emax (Hill) effect | — | Gidari A et al., Nelfinavir: An Old Ally in the COVID-19…, Microorganisms (2022) | [10.3390/microorganisms10122471](https://doi.org/10.3390/microorganisms10122471) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Xie_2020_Nluc_signal](drugs/drug_nelfinavir/pd_Xie_2020_Nluc_signal.md) | SARS-CoV-2-Nluc luciferase signal (relative, normalized to DMSO control) in A549-hACE2 cells ← nelfinavir · direct sigmoid Emax (Hill) effect | — | Xie X et al., A nanoluciferase SARS-CoV-2 for rapid n…, Nature communications (2020) | [10.1038/s41467-020-19055-7](https://doi.org/10.1038/s41467-020-19055-7) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Pellegrin_2002_failure](drugs/drug_nelfinavir/pd_Pellegrin_2002_failure.md) | Virologic failure ← Nelfinavir · categorical (graded) response model | — | Pellegrin I et al., Virologic response to nelfinavir-based…, AIDS (London, England) (2002) | [10.1097/00002030-200207050-00004](https://doi.org/10.1097/00002030-200207050-00004) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Hirt_2007_PAGE_2](drugs/drug_nelfinavir/pgx_Hirt_2007_PAGE_2_CYP2C19_Q100.md) | D. Hirt et al., Effect of CYP2C19 polymorphism on nelfi…, PAGE (2007) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nelfinavir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer/inhibitor/substrate, `ABCG2` inhibitor, `SLCO1A2` inhibitor, `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer/inhibitor/substrate, `ABCG2` inhibitor, `SLCO1A2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inducer/inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inducer/inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` inhibitor, `CYP2C19` inducer/metabolism/substrate, `CYP2C9` inducer, `CYP2D6` inhibitor, `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `CYP3A7` inhibitor, `SLC22A1` inhibitor, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `SLCO2B1` inhibitor, `UGT1A1` inducer | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `UGT1A1` inducer | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inducer/inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inducer/inhibitor/substrate, `ABCB11` substrate, `ABCG2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 09:09 | 3:35 | 4/5/0 | 6/0/0 | 0/0/1 | 33,286/8,832 | einfracz / qwen3.8-27b | 8 | 1/7 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 52 matched, 20 returned
- **screened:** 7  ·  **relevant:** 7
- **records:** 9  ·  extracted 0  ·  needs review 4  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mathôt_2000_PAGE.pdf` | R.A.A. Mathôt et al., Population Pharmacokinetics Of Nelfinav…, PAGE (2000) | popPK | 10 |  |  | The evidence contains explicit quantitative population PK parameters for nelfinavir in children, including CL/F values (1.02 and 1.49 L/h/kg) and AUC. |

<sub>queue written 2026-12-08 09:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arshad_2020 | irrelevant | 0 | 0 | This is a review paper analyzing drug repurposing for SARS-CoV-2 based on existing literature data; it does not report original quantitative population PK parameters (CL, V, ka) for nelfinavir, nor does it provide the specific numeric values in the text (referring instead to external sources or supplementary data not included). |
| PGx | Arshad_2020 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics and pharmacodynamic efficacy for drug repurposing but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Burk_2021 | irrelevant | 1 | 1 | In-vitro mechanistic study of nelfinavir's PXR interaction; no PK disposition parameters (CL, V, half-life, population-PK model) reported. |
| popPK | Chan_2013 | irrelevant | 0 | 0 | The paper is an in-vitro virology study assessing antiviral activity of nelfinavir against MERS-CoV and does not report any pharmacokinetic parameters for nelfinavir. |
| PGx | Chan_2013 | not_relevant | 0 | 0 | The paper reports the in vitro antiviral efficacy of nelfinavir (and other drugs) against MERS-CoV, but it does not contain any data on pharmacogenomics (genetic variants) affecting nelfinavir's PK or PD. |
| PGx | Crommentuyn_2006 | not_relevant | 0 | 0 | The study identifies no covariates (including genetic factors) affecting the pharmacokinetics of nelfinavir or its metabolite M8, and reports no pharmacogenomic effects. |
| popPK | Cvetkovic_2003 | irrelevant | 0 | 0 | The paper is a review of lopinavir/ritonavir where nelfinavir is only mentioned as a comparator drug, and no quantitative PK parameters for nelfinavir are reported. |
| PGx | Cvetkovic_2003 | not_relevant | 0 | 0 | The paper is a review of lopinavir/ritonavir and mentions nelfinavir only for comparative efficacy; it does not report pharmacogenomic effects on nelfinavir. |
| popPK | Ford_2004 | irrelevant | 2 | 0 | The study reports non-compartmental AUC values for intracellular/plasma distribution but does not provide compartmental parameters (CL, V, Q) or half-life, which are required for relevance scoring. |
| PGx | Ford_2004 | not_relevant | 2 | 5 | The paper investigates the association between P-glycoprotein expression (a protein phenotype, not a genetic variant) and drug accumulation, and finds no significant relationship, thus not reporting a pharmacogenomic effect. |
| popPK | Francis_2021 | irrelevant | 0 | 0 | Nelfinavir is only a co-administered comparator affecting medroxyprogesterone acetate PK; no nelfinavir disposition parameters are reported. |
| popPK | Gaucher_2004 | irrelevant | 0 | 0 | The study focuses on the synthesis, in vitro stability, and antiviral activity of prodrugs, reporting no in vivo pharmacokinetic parameters (CL, V, etc.) for nelfinavir. |
| PGx | Gaucher_2004 | not_relevant | 0 | 0 | The paper describes the synthesis and in vitro stability of prodrugs; it does not report on gene variants affecting nelfinavir's PK or PD. |
| popPK | Gidari_2022 | irrelevant | 1 | 2 | In-vitro antiviral potency study (EC50/EC90 in Vero E6 cells) with only literature-derived Cmax ratios; no PK disposition parameters (CL, V, half-life, PK model) for nelfinavir are reported. |
| popPK | Hattori_2020 | irrelevant | 0 | 0 | In-vitro antiviral study of SARS-CoV-2 Mpro inhibitors; nelfinavir is only a comparator with EC50/cytotoxicity data, no PK parameters. |
| PGx | Hirt_2006 | not_relevant | 0 | 0 | The study investigates physiological effects of pregnancy and delivery on nelfinavir pharmacokinetics but does not report any pharmacogenomic data (gene variants or genotypes). |
| PGx | Hirt_2006_2 | not_relevant | 0 | 0 | The study focuses on age-related pharmacokinetic changes in children; there is no mention of pharmacogenomic effects on nelfinavir. |
| PGx | Jackson_2000 | not_relevant | 0 | 0 | The study reports a pharmacokinetic analysis of nelfinavir but does not investigate any gene variants or genotypes, focusing instead on clinical covariates like fluconazole use. |
| popPK | Methaneethorn_2014 | irrelevant | 8 | 0 | The study reports a nelfinavir pharmacokinetic model but no quantitative parameter values (CL, V, ka, etc.) are present in the provided evidence. |
| PGx | Methaneethorn_2014 | not_relevant | 0 | 0 | The paper models a drug-drug interaction between simvastatin and nelfinavir, not a pharmacogenomic effect of a gene variant on nelfinavir. |
| popPK | Millán_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of mycophenolate mofetil (MPA), with nelfinavir serving only as a concomitant HAART agent, and no nelfinavir PK parameters are reported. |
| PGx | Millán_2005 | not_relevant | 0 | 0 | The study reports the pharmacokinetics and pharmacodynamics of mycophenolate mofetil in patients treated with nelfinavir, but it does not report any pharmacogenomic effects (gene variants) on the PK/PD of nelfinavir. |
| popPK | Panhard_2003_PAGE | irrelevant | 0 | 0 | The paper is a methodological simulation study evaluating statistical tests, and while it mentions an interaction trial with nelfinavir, it does not report quantitative PK parameters (CL, V, ka, etc.) for nelfinavir. |
| popPK | Panhard_2005_PAGE_2 | relevant | 8 | 0 | The paper describes a population PK model for nelfinavir in HIV patients, but no specific parameter estimates (e.g., mean Cl, V, or ka values) are reported in the text, only the direction and magnitude of interaction effects. |
| popPK | Panhard_2006_PAGE | relevant | 8 | 0 | The paper describes a population PK study of nelfinavir, but the extracted evidence is an abstract that reports model fit improvements rather than specific numeric parameter values (CL, V, etc.). |
| popPK | Panhard_2007 | irrelevant | 0 | 0 | The study reports population PK parameters for lamivudine, stavudine, and zidovudine; nelfinavir is only mentioned as a co-administered protease inhibitor, with no quantitative PK parameters provided for nelfinavir itself. |
| PGx | Panhard_2007 | not_relevant | 0 | 0 | The study does not report any pharmacogenomic effects (gene variants) on the pharmacokinetic parameters of nelfinavir. |
| popPK | Pellegrin_2002 | relevant | 9 | 2 | The paper describes a population pharmacokinetic analysis of nelfinavir, but the specific quantitative model parameters (CL, V, etc.) are not provided in the evidence, only PK descriptors like Cmin. |
| PGx | Pellegrin_2002 | not_relevant | 0 | 0 | The study analyzes the impact of HIV drug resistance mutations and PK parameters on virologic outcomes; it does not report any human gene variants (pharmacogenomics) affecting nelfinavir PK or PD parameters. |
| popPK | Pfister_2002 | irrelevant | 0 | 0 | The study reports population PK parameters for amprenavir (the subject drug), while nelfinavir is only a co-administered interacting agent. |
| PGx | Pfister_2002 | not_relevant | 0 | 0 | The paper reports pharmacokinetic interactions between drugs, not the effect of a gene variant on PK parameters. |
| popPK | Xie_2020 | irrelevant | 0 | 0 | In vitro antiviral screening study (SARS-CoV-2-Nluc); nelfinavir is only a screened inhibitor with EC50 values, no PK disposition parameters. |
| popPK | Xu_2023 | irrelevant | 3 | 2 | This is an efficacy/clinical study of nelfinavir for COVID-19; only sparse concentration data (Cmax, C5h, trough) appear, with detailed PK values in supplementary tables not provided, and no CL/V/compartmental parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnelfinavir%5D&amp;body=Drug%3A%20nelfinavir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nelfinavir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 09:06 UTC</sub>
