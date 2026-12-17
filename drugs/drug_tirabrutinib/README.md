<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tirabrutinib&quot;}]"></div>

# tirabrutinib

- **generic name:** tirabrutinib
- **ATC codes:** `L01EL06`
- **DrugBank:** [DB15227](https://go.drugbank.com/drugs/DB15227) · **PubChem:** none
- **molar mass:** 454.49 g/mol (C25H22N6O3) — DrugBank

## About

<p><b>Description (Wikipedia).</b> Tirabrutinib (brand name Velexbru) is a drug used for the treatment of autoimmune disorders and hematological malignancies.</p>

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Tirabrutinib?oldid=1330634892">Wikipedia</a> · <a href="https://www.wikidata.org/wiki/Q27283239">Wikidata</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tirabrutinib | parent | 454.49 | C25H22N6O3 | DrugBank | — | Meng_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Meng_2022_reference](drugs/drug_tirabrutinib/Tirabrutinib_Meng2022_reference.md) | — | 1-compartment (no model) | 0 | Meng A et al., Semi-Mechanistic PK/PD Modeling and Sim…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2439](https://doi.org/10.1002/cpt.2439) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Meng_2022_fBTK](drugs/drug_tirabrutinib/pd_Meng_2022_fBTK.md) | free BTK ← tirabrutinib · target-mediated drug disposition | — | Meng A et al., Semi-Mechanistic PK/PD Modeling and Sim…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2439](https://doi.org/10.1002/cpt.2439) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Meng_2022_tBTK](drugs/drug_tirabrutinib/pd_Meng_2022_tBTK.md) | total BTK ← tirabrutinib · target-mediated drug disposition | — | Meng A et al., Semi-Mechanistic PK/PD Modeling and Sim…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2439](https://doi.org/10.1002/cpt.2439) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=tirabrutinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` substrate | not captured |
| distribution | placenta | `ABCB1` substrate | not captured |
| distribution | testis | `ABCB1` substrate | not captured |
| metabolism | kidney | `CYP3A5` substrate | not captured |
| metabolism | liver | `CYP3A4` substrate, `CYP3A5` substrate, `SLCO1B1` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | not captured |
| excretion | kidney | `ABCB1` substrate, `SLC47A1` inhibitor | not captured |
| excretion | liver | `ABCB1` substrate, `SLC47A1` inhibitor | not captured |

<sub>Actors without a tissue in the table: BTK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 16:14 | 2:35 | 0/1/0 | 2/0/0 | 0/0/0 | 91,264/13,699 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 1 matched, 1 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Meng_2022 | not_relevant | 0 | 0 | The paper focuses on PK/PD modeling and dose selection for tirabrutinib but does not report any genetic variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btirabrutinib%5D&amp;body=Drug%3A%20tirabrutinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tirabrutinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 16:12 UTC</sub>
