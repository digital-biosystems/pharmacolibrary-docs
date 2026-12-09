<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G04B&quot;,&quot;href&quot;:&quot;atc/G04B.md&quot;},{&quot;label&quot;:&quot;yohimbine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Yohimbine_Dimaio2011v2_reference&quot;,&quot;label&quot;:&quot;Dimaio_2011_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_yohimbine/Yohimbine_Dimaio2011v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# yohimbine

- **generic name:** yohimbine
- **ATC codes:** `G04BE04`
- **DrugBank:** [DB01392](https://go.drugbank.com/drugs/DB01392) · **PubChem:** [CID 8969](https://pubchem.ncbi.nlm.nih.gov/compound/8969)
- **molar mass:** 354.4427 g/mol (C21H26N2O3) — DrugBank
- **groups:** approved, investigational, vet_approved, withdrawn

## About

Yohimbine is an alpha-2 blocker used to treat erectile dysfunction and hypoactive sexual desire disorder. It is given as an oral tablet and is well absorbed by the gut. It is primarily used as a veterinary drug to reverse xylazine in animals.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412226](https://www.wikidata.org/wiki/Q412226), [Wikipedia](https://en.wikipedia.org/wiki/Yohimbine?oldid=1373876958) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| yohimbine | parent | 354.443 | C21H26N2O3 | DrugBank | [8969](https://pubchem.ncbi.nlm.nih.gov/compound/8969) | Dimaio_2011_2 |

## Start here

> **Dimaio_2011_2_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy adult horses. [Run it in the simulator](drugs/drug_yohimbine/Yohimbine_Dimaio2011v2_reference.md?tab=Simulation) · [record](drugs/drug_yohimbine/Yohimbine_Dimaio2011v2_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span><br><sub>blocking: T1_t_half_terminal</sub> | [Dimaio_2011_2_reference](drugs/drug_yohimbine/Yohimbine_Dimaio2011v2_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Dimaio Knych HK et al., Pharmacokinetics of yohimbine following…, Journal of veterinary pharm… (2011) | [10.1111/j.1365-2885.2010.01194.x](https://doi.org/10.1111/j.1365-2885.2010.01194.x) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q22` · clearance | metabolism | [Michelet_2021_PAGE](drugs/drug_yohimbine/pgx_Michelet_2021_PAGE_CYP2D6_Q22.md) | Robin Michelet et al., Using microdose-based activity measurem…, PAGE (2021) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=yohimbine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` metabolism/substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2D6` metabolism/substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA2A (target), ADRA2B (target), ADRA2C (target), DRD2 (target), DRD3 (target), HTR1A (partial agonist), HTR1B (partial agonist), HTR1D (partial agonist), HTR2A (target), HTR2B (target), HTR2C (target), KCNJ1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 13:03 | 0:03 | 1/0/0 | 0/0/0 | 0/0/1 | 3,408/166 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 222 matched, 20 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Michelet_2021_PAGE.pdf` | Robin Michelet et al., Using microdose-based activity measurem…, PAGE (2021) | popPK | 7 |  |  | The paper describes a population PK model for yohimbine (2-compartment, linear elimination) and provides quantitative thresholds for individual clearance (CL) to define metabolizer phenotypes, but lacks specific population parameter estimates like Vd, ka, or Q. |

<sub>queue written 2026-12-07 13:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abidi_2022 | irrelevant | 0 | 0 | The study is a pharmacological investigation of ginger extract's effect on GI motility where yohimbine is used only as a comparator drug, with no pharmacokinetic parameters reported. |
| popPK | Alba-Betancourt_2019 | irrelevant | 0 | 0 | The study investigates the pharmacological actions of tilifodiolide, where yohimbine is only used as a non-specific antagonist/co-administered agent to evaluate mechanisms. |
| popPK | Arun_2019 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of dexmedetomidine on human umbilical arteries where yohimbine is used only as a pharmacological tool (antagonist) to block alpha-2 receptors, not as the subject of pharmacokinetic analysis. |
| popPK | Choi_2022 | irrelevant | 0 | 0 | The study is a pharmacodynamic pain model in rats where yohimbine is used as a mechanism-based antagonist, not a pharmacokinetic study with disposition parameters. |
| popPK | Choi_2023 | irrelevant | 0 | 0 | The study focuses on the analgesic and anti-inflammatory effects of Rubus occidentalis extract in rats, using yohimbine only as a receptor antagonist tool to investigate mechanisms, without reporting any pharmacokinetic parameters for yohimbine. |
| popPK | Dimaio_2011 | relevant | 10 | 3 | The study reports pharmacokinetics for yohimbine in horses using compartmental analysis, but specific clearance or volume parameters are not explicitly listed in the provided text, only peak concentrations. |
| popPK | Limbird_1983 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro receptor binding study using yohimbine only as a radiolabeled ligand, containing no pharmacokinetic data. |
| popPK | Ma_2019 | irrelevant | 0 | 0 | The study is a pharmacological investigation of a tyramine receptor in an insect where yohimbine serves only as a test antagonist, with no pharmacokinetic parameters reported. |
| popPK | Merlo_1989 | irrelevant | 0 | 0 | Yohimbine is used only as a behavioral probe (anxiogenic agent) in a rat study, with no pharmacokinetic parameters reported. |
| popPK | Michelet_2021_PAGE | relevant | 7 | 4 | The paper describes a population PK model for yohimbine (2-compartment, linear elimination) and provides quantitative thresholds for individual clearance (CL) to define metabolizer phenotypes, but lacks specific population parameter estimates like Vd, ka, or Q. |
| popPK | Njunge_1991 | irrelevant | 0 | 0 | The study evaluates yohimbine as a behavioral agent in mice and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) or models for yohimbine. |
| popPK | Redfern_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacology of RS-15385-197 in rats, using yohimbine only as a comparator agent in in vitro tests without reporting any yohimbine pharmacokinetic parameters. |
| popPK | Rukachaisirikul_2017 | irrelevant | 0 | 0 | The paper is a phytochemical study isolating compounds from plant roots and reports in-vitro biological activities, but contains no pharmacokinetic parameters or models for yohimbine. |
| popPK | Schultz_2024 | irrelevant | 0 | 0 | The study is a medicinal chemistry paper focused on the synthesis and antiplasmodial activity of yohimbine derivatives, containing no pharmacokinetic data or disposition parameters. |
| popPK | Sturgill_1997 | relevant | 9 | 2 | The paper is a human PK study of yohimbine but the provided evidence contains only qualitative descriptions of compartmental behavior without specific numeric parameter values (CL, V, t1/2). |
| popPK | Vázquez_2006 | irrelevant | 0 | 0 | The study is an in vitro receptor characterization study where yohimbine is used only as a ligand for binding assays, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study on isolated rat aortae investigating clonidine, with yohimbine used only as a pharmacological tool/antagonist, not a PK study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Byohimbine%5D&amp;body=Drug%3A%20yohimbine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_yohimbine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:17 UTC</sub>
