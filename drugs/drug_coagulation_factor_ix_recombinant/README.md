<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Coagulation Factor IX (Recombinant)&quot;}]"></div>

# Coagulation Factor IX (Recombinant)

- **generic name:** Coagulation Factor IX (Recombinant)
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00100](https://go.drugbank.com/drugs/DB00100) · **PubChem:** none
- **groups:** approved

## About

**Description.** Recombinant Coagulation Factor IX is a purified Factor IX glycoprotein produced by recombinant DNA technology. It has a primary amino acid sequence that is identical to the Ala148 allelic form of human factor IX, and has structural and functional characteristics similar to those of endogenous factor IX. It is not derived from human blood (unlike human Factor IX complex), and is instead produced by a genetically engineered Chinese hamster ovary (CHO) cell line that secretes recombinant Factor IX into cell medium that is then processed and purified for use as a pharmaceutical agent. 

Recombinant Factor IX is indicated for the control and prevention of bleeding episodes in adult and pediatric patients with congenital factor IX deficiency (Hemophilia B).

**Indication.** For treatment of hemophilia (Christmas disease).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00100">DrugBank DB00100</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Suzuki_2015_reference](drugs/drug_coagulation_factor_ix_recombinant/CoagulationFactorIxRecombinant_Suzuki2015_reference.md) | — | 1-compartment (no model) | 0 | Suzuki N et al., The features of clearance in recombinan…, Haemophilia : the official… (2015) | [10.1111/hae.12672](https://doi.org/10.1111/hae.12672) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=coagulation_factor_ix_recombinant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: F10 (activator), F11 (target), F7 (target), F8 (cofactor), GGCX (substrate), LRP1 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 14:18 | 1:34 | 0/1/0 | 0/0/0 | 0/0/0 | 28,898/5,587 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Suzuki_2016.pdf` | Suzuki A et al., Population pharmacokinetic modelling of…, Haemophilia : the official… (2016) | popPK | 10 | [10.1111/hae.12969](https://doi.org/10.1111/hae.12969) | [27353956](https://pubmed.ncbi.nlm.nih.gov/27353956) | The paper is a population PK study of recombinant factor IX (BeneFIX/nonacog alfa) in humans, but the provided evidence text describes the model structure and covariates without listing specific numeric parameter estimates (e.g., CL, V1, V2, Q values). |
| `Suzuki_2015.pdf` | Suzuki N et al., The features of clearance in recombinan…, Haemophilia : the official… (2015) | popPK | 9 | [10.1111/hae.12672](https://doi.org/10.1111/hae.12672) | [25854709](https://pubmed.ncbi.nlm.nih.gov/25854709) | The study reports quantitative clearance (CL) values for recombinant factor IX (BeneFIX) in humans, including data derived from a one-compartment model simulation. |

<sub>queue written 2026-12-11 14:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Monroe_2016 | not_relevant | 0 | 0 | The paper characterizes the molecular structure and activity of the drug (trenonacog alfa) itself, rather than reporting how genetic variants affect its pharmacokinetics or pharmacodynamics in humans. |
| popPK | Preijers_2016_PAGE | relevant | 8 | 2 | The paper describes a simulation study using population PK parameters for recombinant factor IX, but the specific numeric values are cited from external literature rather than presented in the provided text. |
| popPK | Suzuki_2016 | relevant | 10 | 1 | The paper is a population PK study of recombinant factor IX (BeneFIX/nonacog alfa) in humans, but the provided evidence text describes the model structure and covariates without listing specific numeric parameter estimates (e.g., CL, V1, V2, Q values). |
| popPK | Tegenge_2020 | irrelevant | 2 | 0 | The abstract mentions using a population PK model but does not provide the specific numeric parameter values (CL, V, etc.) for coagulation_factor_ix_recombinant, and the study focuses on validating sampling methods for AUC prediction rather than reporting the underlying model parameters. |
| PGx | You_2021 | not_relevant | 0 | 0 | The study investigates the PK/PD of a new drug (DalcA) but does not analyze the impact of any specific gene variant/genotype on these parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoagulation_factor_ix_recombinant%5D&amp;body=Drug%3A%20coagulation_factor_ix_recombinant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_coagulation_factor_ix_recombinant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 14:17 UTC</sub>
