<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C07A&quot;,&quot;href&quot;:&quot;atc/C07A.md&quot;},{&quot;label&quot;:&quot;nebivolol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nebivolol_Marques2022_reference&quot;,&quot;label&quot;:&quot;Marques_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nebivolol/Nebivolol_Marques2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chen_2013_ACoP_2_DBP&quot;,&quot;label&quot;:&quot;Chen_2013_ACoP_2 \u00b7 DBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_nebivolol/pd_Chen_2013_ACoP_2_DBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# nebivolol

- **generic name:** nebivolol
- **ATC codes:** `C07AB12`, `C07BB12`, `C07FB12`, `C09BX07`, `C09DX05`, `C10BX22`
- **DrugBank:** [DB04861](https://go.drugbank.com/drugs/DB04861) · **PubChem:** [CID 71301](https://pubchem.ncbi.nlm.nih.gov/compound/71301)
- **molar mass:** 405.435 g/mol (C22H25F2NO4) — DrugBank
- **groups:** approved, investigational

## About

This selective beta blocker manages high blood pressure and heart failure. The medication is given orally in tablet form. It is a generic option available in the United Kingdom.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418130](https://www.wikidata.org/wiki/Q418130), [Wikipedia](https://en.wikipedia.org/wiki/Nebivolol?oldid=1369604339) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| nebivolol | parent | 405.435 | C22H25F2NO4 | DrugBank | [71301](https://pubchem.ncbi.nlm.nih.gov/compound/71301) | Marques_2022 |
| nebivolol glucuronide | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Marques_2022_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> young and healthy individuals. [Run it in the simulator](drugs/drug_nebivolol/Nebivolol_Marques2022_reference.md?tab=Simulation) · [record](drugs/drug_nebivolol/Nebivolol_Marques2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [Marques_2022_reference](drugs/drug_nebivolol/Nebivolol_Marques2022_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 | Marques L et al., New Data for Nebivolol after In Silico…, Pharmaceutics (2022) | [10.3390/pharmaceutics14091911](https://doi.org/10.3390/pharmaceutics14091911) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Jonsson_2014_PAGE_reference](drugs/drug_nebivolol/Nebivolol_Jonsson2014_reference.md) | — | parent + metabolite (no model) | 0 | E. Niclas Jonsson et al., A Population PK Analysis of Nebivolol a…, PAGE (2014) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Magnusson_2014_PAGE_diastolic_ambulatory_measured_BP](drugs/drug_nebivolol/pd_Magnusson_2014_PAGE_diastolic_ambulatory_measured_BP.md) | diastolic ambulatory measured BP ← nebivolol · inhibition effect | — | Mats O. Magnusson et al., A Population PK/PD Analysis of Nebivolo…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Magnusson_2014_PAGE_sitting_cuff_measured_blood_pressure](drugs/drug_nebivolol/pd_Magnusson_2014_PAGE_sitting_cuff_measured_blood_pressure.md) | sitting cuff-measured blood pressure ← nebivolol · inhibition effect | — | Mats O. Magnusson et al., A Population PK/PD Analysis of Nebivolo…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Magnusson_2014_PAGE_systolic_ambulatory_measured_BP](drugs/drug_nebivolol/pd_Magnusson_2014_PAGE_systolic_ambulatory_measured_BP.md) | systolic ambulatory measured BP ← nebivolol · inhibition effect | — | Mats O. Magnusson et al., A Population PK/PD Analysis of Nebivolo…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Chen_2013_ACoP_2_DBP](drugs/drug_nebivolol/pd_Chen_2013_ACoP_2_DBP.md) | seated diastolic blood pressure ← d,l-nebivolol · direct Emax (saturable) effect | ▶ model + simulator | Chun Lin Chen et al., Modeling and Simulation of Nebivolol to… (2013) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange" title="the extraction is incomplete or inconsistent.">needs review</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Jonsson_2014_PAGE](drugs/drug_nebivolol/pgx_Jonsson_2014_PAGE_CYP2D6_Q100.md) | E. Niclas Jonsson et al., A Population PK Analysis of Nebivolol a…, PAGE (2014) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nebivolol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | brain | `CYP2D6` metabolism/substrate | DrugBank actor |
| metabolism | liver | `CYP2C19` substrate, `CYP2D6` metabolism/substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ADRB1 (target), ADRB2 (target), ADRB3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:34 | 0:36 | 1/1/0 | 4/0/0 | 1/0/0 | 9,410/4,866 | einfracz / qwen3.8-27b | 16 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jonsson_2014_PAGE.pdf` | E. Niclas Jonsson et al., A Population PK Analysis of Nebivolol a…, PAGE (2014) | popPK | 10 |  |  | The paper reports population PK parameters (CL/F) for d- and l-nebivolol with specific numeric values for extensive and poor metabolizers in the text. |

<sub>queue written 2026-12-07 22:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bocci_2020 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral screening study that reports EC50 values for nebivolol against SARS-CoV-2, but it does not report any pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Bundkirchen_2001 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of nebivolol on cardiac calcium sensitivity in skinned fibers and isolated trabeculae, not its pharmacokinetic disposition parameters. |
| PD | Bundkirchen_2001 | not_relevant | 0 | 0 | The study reports a negative result (no effect) on cardiac calcium sensitivity and does not provide a pharmacodynamic exposure-response or dose-response model for nebivolol. |
| PGx | Chen_2013_ACoP_2 | not_relevant | 1 | 1 | The paper reports that CYP2D6 genotype did not have a significant effect on the DBP PK-PD relationship. |
| popPK | Chen_2014_ACoP_2 | irrelevant | 2 | 0 | The study is a pharmacodynamic analysis of blood pressure where nebivolol's PK is represented by pre-calculated individual exposure estimates rather than reported quantitative PK parameter values. |
| popPK | Garbán_2004 | irrelevant | 0 | 0 | The study investigates the mechanism of action (estrogen receptor binding and vascular response) in isolated rat aortic rings and cell lines, not pharmacokinetic disposition parameters. |
| popPK | Gschwend_2009 | irrelevant | 0 | 0 | The study is a mechanistic investigation of vascular function in rats and does not report pharmacokinetic parameters for nebivolol. |
| PD | Gschwend_2009 | not_relevant | 2 | 1 | The study reports pharmacodynamic effects (endothelial relaxation) at fixed doses but does not provide concentration-effect data, PK parameters, or a fitted PD model with numeric parameters like EC50 or slope. |
| popPK | Kannan_2012 | irrelevant | 0 | 0 | Nebivolol is used only as a positive control in a zebrafish cardiovascular toxicity assay, and no pharmacokinetic parameters (CL, V, ka, etc.) are reported. |
| PD | Kannan_2012 | not_relevant | 1 | 0 | Nebivolol is used only as a single-dose positive control for comparison; no dose-response curve or numeric PD parameters (EC50, Emax) are reported for nebivolol. |
| popPK | Magnusson_2014_PAGE | irrelevant | 2 | 0 | The paper focuses on PK/PD modeling for blood pressure response, utilizing pre-estimated exposure values without reporting specific quantitative PK parameters (CL, V, etc.) for nebivolol. |
| popPK | Okamoto_2014 | irrelevant | 0 | 0 | The study is a pharmacodynamic trial assessing blood pressure effects and mechanisms of action, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for nebivolol. |
| popPK | Rawat_2023 | relevant | 4 | 8 | The study reports ocular PK parameters (Cmax, AUC, Tmax) for nebivolol in rabbits, but lacks standard systemic disposition parameters like clearance (CL) or volume of distribution (V). |
| popPK | Rosenkranz_2006 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasodilatory properties in rat aorta, not a pharmacokinetic study reporting disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnebivolol%5D&amp;body=Drug%3A%20nebivolol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nebivolol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 22:33 UTC</sub>
