<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Indisulam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Indisulam_Keizer2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Keizer_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_indisulam/Indisulam_Keizer2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Indisulam

- **generic name:** Indisulam
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06370](https://go.drugbank.com/drugs/DB06370) · **PubChem:** [CID 216468](https://pubchem.ncbi.nlm.nih.gov/compound/216468)
- **molar mass:** 385.846 g/mol (C14H12ClN3O4S2) — DrugBank
- **groups:** investigational

## About

**Indication.** Investigated for use/treatment in lung cancer.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB06370">DrugBank DB06370</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| indisulam | parent | 385.846 | C14H12ClN3O4S2 | DrugBank | [216468](https://pubchem.ncbi.nlm.nih.gov/compound/216468) | Keizer_2015, Zandvliet_2005_PAGE |

## Start here

> **Keizer_2015_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Adult patients with advanced solid tumours enrolled in a phase I dose-escalation trial of indisulam (E7070) in combination with irinotecan (Ryan et al. 2005); the trial supplying the PK data was sponsored by Eisai., n = 34. [Run it in the simulator](drugs/drug_indisulam/Indisulam_Keizer2015_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_indisulam/Indisulam_Keizer2015_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Keizer_2015_nlmixr2lib](drugs/drug_indisulam/Indisulam_Keizer2015_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Keizer RJ et al., Incorporation of concentration data bel…, Pharmacology research & per… (2015) | [10.1002/prp2.131](https://doi.org/10.1002/prp2.131) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Zandvliet_2005_PAGE_reference](drugs/drug_indisulam/Indisulam_Zandvliet2005_reference.md) | — | 1-compartment (no model) | 1 | A.S. Zandvliet et al., A physiologically based population phar…, PAGE (2005) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zandvliet_2007_PAGE_myelosuppression](drugs/drug_indisulam/pd_Zandvliet_2007_PAGE_myelosuppression.md) | myelosuppression ← indisulam · disease-progression model | — | Anthe S. Zandvliet et al., Phase I study design of indisulam: eval…, PAGE (2007) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange" title="the extraction is incomplete or inconsistent.">needs review</span> | **CYP2C19** | `Q100` — no parameter target — an association/risk finding, not a parameter shift (dose limiting neutropenia)<br>`Q47` · k10 (k10) | metabolism | [Zandvliet_2006_PAGE](drugs/drug_indisulam/pgx_Zandvliet_2006_PAGE_CYP2C19_Q100.md) | Zandvliet et al., Pharmacogenetically guided dosing of th…, PAGE (2006) | — |
| <span class="pk-badge pk-badge--orange" title="the extraction is incomplete or inconsistent.">needs review</span> | **CYP2C9** | `Q100` — no parameter target — an association/risk finding, not a parameter shift (dose limiting neutropenia)<br>`Q66` · Vmax (Vmax) | metabolism | [Zandvliet_2006_PAGE](drugs/drug_indisulam/pgx_Zandvliet_2006_PAGE_CYP2C9_Q100.md) | Zandvliet et al., Pharmacogenetically guided dosing of th…, PAGE (2006) | — |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Zandvliet_2007_PAGE_2](drugs/drug_indisulam/pgx_Zandvliet_2007_PAGE_2_CYP2C_Q100.md) | Anthe S. Zandvliet et al., Dose individualization of indisulam to…, PAGE (2007) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=indisulam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP2C19` metabolism, `CYP2C9` metabolism/substrate, `CYP2D6` inhibitor, `CYP2E1` inhibitor, `CYP3A4` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CA9 (modulator), CYP2C (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:12 | 0:15 | 1/1/0 | 1/0/0 | 2/0/1 | 9,807/2,296 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 35 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zandvliet_2005_PAGE.pdf` | A.S. Zandvliet et al., A physiologically based population phar…, PAGE (2005) | popPK | 10 |  |  | The paper presents a population PK model for indisulam in humans with specific quantitative parameters (Km, binding capacities, dissociation constants) reported in the abstract. |

<sub>queue written 2026-12-08 07:12 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Huitema_2008_PAGE | irrelevant | 2 | 0 | This is a review/presentation summarizing the use of PK/PD modelling in oncology; while it mentions indisulam, it does not report specific quantitative PK parameter values for the drug. |
| popPK | Soto_2010_PAGE | irrelevant | 0 | 0 | The paper focuses on pharmacodynamic modeling of neutropenia and does not report quantitative population pharmacokinetic parameters for indisulam. |
| popPK | Zandvliet_2006_PAGE | relevant | 5 | 2 | The study reports relative changes in elimination parameters (k10, Vmax) due to genetic variants but does not provide absolute quantitative PK values (CL, V, ka) in the evidence provided. |
| popPK | Zandvliet_2006_PAGE_2 | relevant | 9 | 3 | The study presents a semi-mechanistic PK/PD model for indisulam in humans, reporting specific parameters like CYP2C9 turnover time (9.2 days) and variability, but lacks explicit values for standard PK parameters like CL or V in the provided text. |
| PGx | Zandvliet_2006_PAGE_2 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (capecitabine inhibiting CYP2C9-mediated indisulam elimination), not a pharmacogenomic effect based on genetic variants. |
| popPK | Zandvliet_2007_PAGE | irrelevant | 4 | 0 | The paper describes the PK modeling methodology and study design optimization for indisulam but does not report specific numeric parameter values (CL, V, etc.) in the provided evidence, which are likely in the full article or supplementary material. |
| popPK | Zandvliet_2007_PAGE_2 | relevant | 8 | 3 | The paper describes a population pharmacokinetic model for indisulam and identifies covariates affecting elimination, but specific numeric parameter values (CL, V, etc.) are not explicitly listed in the text provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bindisulam%5D&amp;body=Drug%3A%20indisulam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_indisulam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 07:12 UTC</sub>
