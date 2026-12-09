<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H01A&quot;,&quot;href&quot;:&quot;atc/H01A.md&quot;},{&quot;label&quot;:&quot;mecasermin&quot;}]"></div>

# mecasermin

- **generic name:** mecasermin
- **ATC codes:** `H01AC03`
- **DrugBank:** [DB01277](https://go.drugbank.com/drugs/DB01277) · **PubChem:** none
- **groups:** approved, investigational

## About

Mecasermin is a recombinant growth hormone analogue used to treat severe primary insulin-like growth factor 1 deficiency, such as Laron syndrome. The medication is authorised in the European Union for use in Laron Syndrome.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6804390](https://www.wikidata.org/wiki/Q6804390), [Wikipedia](https://en.wikipedia.org/wiki/Mecasermin?oldid=1298592287) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states igf1</sub> | [He_2025_nlmixr2lib_ypegrhgh](drugs/drug_mecasermin/Mecasermin_He2025_nlmixr2lib_ypegrhgh.md) | — | nonlinear / manual (no model) | 0 | He Y et al., Population pharmacokinetics/pharmacodyn…, Frontiers in pharmacology (2025) | [10.3389/fphar.2025.1651323](https://doi.org/10.3389/fphar.2025.1651323) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=mecasermin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: IGF1 (gene replacement), IGF1R (target), IGF2R (target), IGFALS (carrier), IGFBP1 (carrier), IGFBP2 (carrier), IGFBP3 (carrier), IGFBP3 (inhibitor), IGFBP4 (carrier), IGFBP5 (carrier), IGFBP6 (carrier), INSR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 09:15 | 1:39 | 1/0/0 | 0/0/0 | 0/0/0 | 83,048/1,157 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ashkenazi_2016 | irrelevant | 0 | 0 | The study investigates TV-1106 (an albumin-fused growth hormone), not mecasermin. |
| popPK | Burkhardt_2014 | irrelevant | 0 | 0 | The paper studies the mechanism of ethanol's effect on astroglial proliferation in rats and does not involve mecasermin or any pharmacokinetic parameters. |
| popPK | Germinario_1995 | irrelevant | 0 | 0 | The paper studies the effect of IGF-1 on HIV replication in vitro and does not involve mecasermin or its pharmacokinetics. |
| popPK | He_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of YPEG-rhGH, a different drug, not mecasermin. |
| popPK | Johansson_2025 | irrelevant | 0 | 0 | The paper focuses on low-dose tamoxifen and biomarkers (IGFBP-3, IGF-I) for breast cancer efficacy, containing no data on mecasermin pharmacokinetics. |
| popPK | Kaplan_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of veligrotug (an anti-IGF-1R antibody), not mecasermin. |
| popPK | Khaowroongrueng_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of R7072, a monoclonal antibody, in mice, not mecasermin. |
| popPK | Mizuno_2001 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of IGF-1, not mecasermin. |
| popPK | Motani_1996 | irrelevant | 0 | 0 | The study investigates the effect of IGF-1 (mecasermin) on platelet aggregation and calcium signaling, not its pharmacokinetics. |
| popPK | Murray_2025 | irrelevant | 0 | 0 | The study investigates the effects of exercise and protein supplementation on IGF-1 concentrations and is not a pharmacokinetic study of mecasermin. |
| popPK | Neumeyer_2026 | irrelevant | 1 | 1 | The study reports pharmacokinetic parameters for NNZ-2591 (an IGF-1 metabolite analog), not for the drug mecasermin. |
| popPK | Thorsted_2016 | irrelevant | 0 | 0 | The study focuses on recombinant human growth hormone (rhGH), not mecasermin. |
| popPK | Toffoletto_2016 | irrelevant | 0 | 0 | The study evaluates recombinant human growth hormone (r-hGH), not mecasermin. |
| popPK | Xing_2006 | irrelevant | 0 | 0 | The paper investigates the electrophysiological effects of IGF-1 on ion channels in rat neurons, not the pharmacokinetics of mecasermin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmecasermin%5D&amp;body=Drug%3A%20mecasermin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mecasermin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:14 UTC</sub>
