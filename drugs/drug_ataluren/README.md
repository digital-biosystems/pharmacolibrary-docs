<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M09A&quot;,&quot;href&quot;:&quot;atc/M09A.md&quot;},{&quot;label&quot;:&quot;ataluren&quot;}]"></div>

# ataluren

- **generic name:** ataluren
- **ATC codes:** `M09AX03`
- **DrugBank:** [DB05016](https://go.drugbank.com/drugs/DB05016) · **PubChem:** [CID 11219835](https://pubchem.ncbi.nlm.nih.gov/compound/11219835)
- **molar mass:** 284.242 g/mol (C15H9FN2O3) — DrugBank

## About

Ataluren is a medication used to treat Duchenne muscular dystrophy. The drug was sold under the brand name Translarna and was authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q753330](https://www.wikidata.org/wiki/Q753330), [Wikipedia](https://en.wikipedia.org/wiki/Ataluren?oldid=1384988434) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ataluren | parent | 284.242 | C15H9FN2O3 | DrugBank | [11219835](https://pubchem.ncbi.nlm.nih.gov/compound/11219835) | Melhem_2013_ACoP |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Melhem_2013_ACoP_reference](drugs/drug_ataluren/Ataluren_Melhem2013_reference.md) | — | 2-compartment (no model) | 4 | Murad Melhem et al., Population Pharmacokinetic (PK) Analyse… (2013) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [VanWart_2013_ACoP_reference](drugs/drug_ataluren/Ataluren_VanWart2013_reference.md) | — | 1-compartment (no model) | 0 | Scott Van Wart et al., Keep on Walking: Pharmacokinetic- Pharm… (2013) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanWart_2013_ACoP_kdis_reduction](drugs/drug_ataluren/pd_VanWart_2013_ACoP_kdis_reduction.md) | reduction in kdis(0) (slowing nmDBMD disease progression) ← ataluren · direct Emax (saturable) effect | — | Scott Van Wart et al., Keep on Walking: Pharmacokinetic- Pharm… (2013) | — |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=ataluren).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FAU (modulator), RPL10 (modulator), RPL10A (modulator), RPL11 (modulator), RPL12 (modulator), RPL13 (modulator), RPL13A (modulator), RPL14 (modulator), RPL15 (modulator), RPL17 (modulator), RPL18 (modulator), RPL18A (modulator), RPL19 (modulator), RPL21 (modulator), RPL22 (modulator), RPL23 (modulator), RPL23A (modulator), RPL24 (modulator), RPL26 (modulator), RPL27 (modulator), RPL27A (modulator), RPL28 (modulator), RPL29 (modulator), RPL3 (modulator), RPL30 (modulator), RPL31 (modulator), RPL32 (modulator), RPL34 (modulator), RPL35 (modulator), RPL35A (modulator), RPL36 (modulator), RPL36A (modulator), RPL37 (modulator), RPL37A (modulator), RPL38 (modulator), RPL39 (modulator), RPL4 (modulator), RPL41 (modulator), RPL5 (modulator), RPL6 (modulator), RPL7 (modulator), RPL7A (modulator), RPL8 (modulator), RPL9 (modulator), RPLP0 (modulator), RPLP1 (modulator), RPS10 (modulator), RPS11 (modulator), RPS12 (modulator), RPS13 (modulator), RPS14 (modulator), RPS15 (modulator), RPS15A (modulator), RPS16 (modulator), RPS17 (modulator), RPS18 (modulator), RPS19 (modulator), RPS2 (modulator), RPS20 (modulator), RPS21 (modulator), RPS23 (modulator), RPS24 (modulator), RPS25 (modulator), RPS26 (modulator), RPS27 (modulator), RPS27A (modulator), RPS28 (modulator), RPS29 (modulator), RPS3 (modulator), RPS3A (modulator), RPS4X (modulator), RPS4Y1 (modulator), RPS5 (modulator), RPS6 (modulator), RPS7 (modulator), RPS8 (modulator), RPS9 (modulator), RPSA (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 16:20 | 1:22 | 1/1/0 | 1/0/0 | 0/0/0 | 42,660/10,152 | einfracz / qwen3.8-27b | 4 | 1/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Melhem_2013_ACoP.pdf` | Murad Melhem et al., Population Pharmacokinetic (PK) Analyse… (2013) | popPK | 10 |  |  | The paper provides a complete population pharmacokinetic model for ataluren with all numeric parameter estimates (CL/F, Vc/F, Vp/F, CLd/F, ka parameters) clearly presented in Table 1. |

<sub>queue written 2026-12-07 16:19 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study is mechanistic and efficacy-focused (readthrough and GAG levels) and does not report pharmacokinetic parameters for ataluren. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bataluren%5D&amp;body=Drug%3A%20ataluren%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ataluren%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 16:19 UTC</sub>
