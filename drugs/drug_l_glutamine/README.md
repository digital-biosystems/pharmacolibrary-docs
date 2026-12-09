<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Glutamine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;LGlutamine_Sadaf2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Sadaf_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_l_glutamine/LGlutamine_Sadaf2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# L-Glutamine

- **generic name:** L-Glutamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00130](https://go.drugbank.com/drugs/DB00130) · **PubChem:** [CID 5961](https://pubchem.ncbi.nlm.nih.gov/compound/5961)
- **molar mass:** 146.1445 g/mol (C5H10N2O3) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

**Description.** A non-essential amino acid present abundantly throughout the body and is involved in many metabolic processes. It is synthesized from glutamic acid and ammonia. It is the principal carrier of nitrogen in the body and is an important energy source for many cells. An oral formulation of L-glutamine was approved by the FDA in July 2017 for use in sickle cell disease [L892]. This oral formulation is marketed under the tradename Endari by Emmaus Medical.

**Indication.** Used for nutritional supplementation, also for treating dietary shortage or imbalance.

Used to reduce the acute complications of sickle cell disease in adult and pediatric patients 5 years of age and older [FDA Label].

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00130">DrugBank DB00130</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| l-glutamine | parent | 146.144 | C5H10N2O3 | DrugBank | [5961](https://pubchem.ncbi.nlm.nih.gov/compound/5961) | Sadaf_2024 |

## Start here

> **Sadaf_2024_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Sickle cell disease (N = 8: 4 homozygous sickle cell anemia HbSS, 4 sickle-hemoglobin C disease HbSC) plus healthy adult volunteers with a normal hemoglobin profile (N = 4, HbAA). Concomitant hydroxyurea was allowed if the dose had been stable for 3 months and stayed unchanged during the trial; the, n = 12. [Run it in the simulator](drugs/drug_l_glutamine/LGlutamine_Sadaf2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_l_glutamine/LGlutamine_Sadaf2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Sadaf_2024_nlmixr2lib](drugs/drug_l_glutamine/LGlutamine_Sadaf2024_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Sadaf (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=l_glutamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ASNS (substrate), CAD (substrate), CTPS1 (substrate), CTPS1 (target), F13A1 (substrate), GATB (substrate), GFPT2 (substrate), GLS (substrate), GLS2 (substrate), GLUL (product), GMPS (substrate), KYAT1 (substrate), NADSYN1 (substrate), PFAS (substrate), PPAT (substrate), QARS1 (substrate), SLC16A10 (inhibitor), SLC1A5 (substrate), SLC38A1 (substrate), SLC38A2 (substrate), SLC38A3 (substrate), SLC6A14 (substrate), SLC7A5 (substrate), SLC7A6 (substrate), SLC7A7 (substrate), SLC7A8 (substrate), SLC7A9 (substrate), TGM1 (substrate), TGM2 (substrate), TGM3 (substrate), TGM4 (substrate), TGM5 (substrate), TGM6 (substrate), TGM7 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 1/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_glutamine%5D&amp;body=Drug%3A%20l_glutamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_glutamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
