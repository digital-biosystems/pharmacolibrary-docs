<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H01A&quot;,&quot;href&quot;:&quot;atc/H01A.md&quot;},{&quot;label&quot;:&quot;somatropin&quot;}]"></div>

# somatropin

- **generic name:** somatropin
- **ATC codes:** `H01AC01`
- **DrugBank:** [DB00052](https://go.drugbank.com/drugs/DB00052) · **PubChem:** none
- **groups:** approved, investigational

## About

Somatropin is a pituitary hormone used to treat growth disorders, Turner syndrome, and Prader-Willi syndrome. It is administered by subcutaneous or intramuscular injection. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q19709937](https://www.wikidata.org/wiki/Q19709937), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states igf1</sub> | [Papathanasiou_2021_nlmixr2lib](drugs/drug_somatropin/Somatropin_Papathanasiou2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Papathanasiou T et al., Population Pharmacokinetics and Pharmac…, Clinical pharmacokinetics (2021) | [10.1007/s40262-021-01011-3](https://doi.org/10.1007/s40262-021-01011-3) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_somatropin/Somatropin_Papathanasiou2021_reference.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, depot2, transit2, igf1</sub> | [Thorsted_2016_nlmixr2lib](drugs/drug_somatropin/Somatropin_Thorsted2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Thorsted A et al., Translational mixed-effects PKPD modell…, British journal of pharmaco… (2016) | [10.1111/bph.13473](https://doi.org/10.1111/bph.13473) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, transit1, effect1, effect2, ef…</sub> | [↳ nlmixr2lib_rat](drugs/drug_somatropin/Somatropin_Thorsted2016_nlmixr2lib_rat.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [González-Sales_2015_reference](drugs/drug_somatropin/Somatropin_GonzlezSales2015_reference.md) | — | 1-compartment (no model) | 0 | González-Sales M et al., Population pharmacokinetic analysis of…, Clinical pharmacokinetics (2015) | [10.1007/s40262-014-0202-x](https://doi.org/10.1007/s40262-014-0202-x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Thorsted_2016_IGF_1](drugs/drug_somatropin/pd_Thorsted_2016_IGF_1.md) | insulin-like growth factor 1 (IGF-1) ← recombinant human growth hormone · indirect response — drug stimulates the production of insulin-like growth factor 1 (IGF-1) | — | Thorsted A et al., Translational mixed-effects PKPD modell…, British journal of pharmaco… (2016) | [10.1111/bph.13473](https://doi.org/10.1111/bph.13473) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Thorsted_2016_bodyweight_gain](drugs/drug_somatropin/pd_Thorsted_2016_bodyweight_gain.md) | bodyweight gain ← insulin-like growth factor 1 · direct linear effect | — | Thorsted A et al., Translational mixed-effects PKPD modell…, British journal of pharmaco… (2016) | [10.1111/bph.13473](https://doi.org/10.1111/bph.13473) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=somatropin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inducer, `CYP2C19` inhibitor | DrugBank actor |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: GHR (target), PRLR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:54 | 0:00 | 3/2/0 | 0/2/0 | 0/0/0 | 1,357/77 | einfracz / qwen3.8-27b | 7 | 1/6 | 6/1 | 0 |

## Coverage

- **PubMed hits:** 243 matched, 20 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 0  ·  needs review 3  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albin_2012 | irrelevant | 0 | 0 | The study analyzes estradiol levels and pubertal growth, not the pharmacokinetics of somatropin. |
| popPK | Cheng_2022 | relevant | 9 | 3 | The paper is a population PK/PD study of PEG-rhGH (somatropin conjugate) in humans, but the specific numeric parameter values are not explicitly listed in the provided abstract text and are likely in the full results tables or supplementary material. |
| popPK | Denson_2008 | irrelevant | 2 | 0 | The paper is a review of growth hormone therapy and does not contain original quantitative pharmacokinetic parameter values. |
| popPK | Dubois_2011_PAGE_3 | irrelevant | 4 | 0 | The paper uses somatropin as a methodological example for bioequivalence testing but does not report the specific numeric PK parameter values (CL, V, ka) for somatropin in the provided evidence. |
| popPK | Dubois_2012 | irrelevant | 1 | 0 | The paper describes a methodological analysis of a somatropin trial but the provided evidence contains no specific numeric parameter values (e.g., CL, V, ka). |
| popPK | González-Sales_2015_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of tesamorelin, not somatropin. |
| popPK | He_2025 | relevant | 7 | 4 | The paper reports a population PK model for YPEG-rhGH (a PEGylated growth hormone derivative) in humans, but it is a modified product rather than native somatropin, and key numeric parameter values are referenced in Table 3 which is not fully provided in the evidence. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of p-Coumaric Acid (from bamboo extract) in humans as an alternative to growth hormone therapy, but does not report PK parameters for somatropin itself. |
| popPK | Lu_2024 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of anti-GH antibodies, not a pharmacokinetic study of somatropin. |
| popPK | Peng_2025 | irrelevant | 1 | 0 | The study investigates GB08, a novel Fc-GH long-acting analogue, rather than somatropin, which is only included as a short-acting comparator. |
| popPK | Prins_2025 | irrelevant | 0 | 0 | The paper investigates in vitro ghrelin receptor signaling mechanisms and does not report pharmacokinetic parameters for somatropin. |
| popPK | Raun_1998 | irrelevant | 0 | 0 | The study investigates the pharmacology of the drug ipamorelin, not the pharmacokinetics of somatropin. |
| popPK | Stanhope_2010 | irrelevant | 2 | 0 | The paper discusses rhGH (Growth Hormone) rather than Somatropin (a growth hormone receptor agonist) and contains no numeric PK parameters for Somatropin. |
| popPK | Thorsted_2016 | relevant | 9 | 3 | The study develops a quantitative PK model for rhGH (a somatropin analog) in rats and humans, but the evidence text lacks specific numeric parameter values for clearance or volume. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The paper presents a general pharmacodynamic modeling framework and simulations, with no specific data or parameter estimates for somatropin. |
| popPK | Zhao_2026 | relevant | 10 | 2 | The study is a population PK/PD modeling study for Pegpesen (a somatropin formulation), but the specific numeric PK parameter estimates (CL, V, etc.) are not present in the provided text or numeric lines; only PD outcomes (GV, IGF-1) and dosing details are reported. |
| popPK | van_2021 | irrelevant | 0 | 0 | The paper focuses on statistical power for modeling pulsatile growth hormone (GH) secretion using a hypothetical drug, not on the pharmacokinetic parameters of somatropin itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsomatropin%5D&amp;body=Drug%3A%20somatropin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_somatropin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:23 UTC</sub>
