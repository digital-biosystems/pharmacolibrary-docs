<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R06A&quot;,&quot;href&quot;:&quot;atc/R06A.md&quot;},{&quot;label&quot;:&quot;ebastine&quot;}]"></div>

# ebastine

- **generic name:** ebastine
- **ATC codes:** `R06AX22`
- **DrugBank:** [DB11742](https://go.drugbank.com/drugs/DB11742) · **PubChem:** [CID 3191](https://pubchem.ncbi.nlm.nih.gov/compound/3191)
- **molar mass:** 469.6576 g/mol (C32H39NO2) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

Ebastine is a systemic antihistamine used to treat allergic conditions. It is administered orally in forms such as tablets and syrups. Ebastine is widely used and approved for medical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2327739](https://www.wikidata.org/wiki/Q2327739), [Wikipedia](https://en.wikipedia.org/wiki/Ebastine?oldid=1385178886) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| carebastine | metabolite | — (mass units only) | — | — | — | — |
| hydroxyebastine | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Kang_2011_reference](drugs/drug_ebastine/Ebastine_Kang2011_reference.md) | — | general linear (no model) | 0 | Kang W et al., Myocardial pharmacokinetics of ebastine…, British journal of pharmaco… (2011) | [10.1111/j.1476-5381.2011.01338.x](https://doi.org/10.1111/j.1476-5381.2011.01338.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Kang_2011_LVDP](drugs/drug_ebastine/pd_Kang_2011_LVDP.md) | left ventricular developed pressure ← ebastine · direct Emax (saturable) effect | — | Kang W et al., Myocardial pharmacokinetics of ebastine…, British journal of pharmaco… (2011) | [10.1111/j.1476-5381.2011.01338.x](https://doi.org/10.1111/j.1476-5381.2011.01338.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Ohtani_1999_QT](drugs/drug_ebastine/pd_Ohtani_1999_QT.md) | QT prolongation ← Ebastine · delayed effect through an effect compartment | — | Ohtani H et al., Pharmacokinetic-pharmacodynamic analysi…, Biopharmaceutics & drug dis… (1999) | [10.1002/(sici)1099-081x(199903)20:2&lt;101::aid-bdd160&gt;3.0.co;2-l](https://doi.org/10.1002/(sici)1099-081x(199903)20:2&lt;101::aid-bdd160&gt;3.0.co;2-l) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Vatansever_2021_Mpro](drugs/drug_ebastine/pd_Vatansever_2021_Mpro.md) | Mpro activity ← ebastine · direct sigmoid Emax (Hill) effect | — | Vatansever EC et al., Bepridil is potent against SARS-CoV-2 i…, Proceedings of the National… (2021) | [10.1073/pnas.2012201118](https://doi.org/10.1073/pnas.2012201118) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ebastine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 20:51 | 0:12 | 0/1/0 | 3/0/0 | 0/0/0 | 5,851/1,480 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ohtani_1999.pdf` | Ohtani H et al., Pharmacokinetic-pharmacodynamic analysi…, Biopharmaceutics & drug dis… (1999) | popPK | 8 | [10.1002/(sici)1099-081x(199903)20:2&lt;101::aid-bdd160&gt;3.0.co;2-l](https://doi.org/10.1002/(sici)1099-081x(199903)20:2<101::aid-bdd160>3.0.co;2-l) | [10206325](https://pubmed.ncbi.nlm.nih.gov/10206325) | The study describes a PK-PD analysis of ebastine in rats and reports PD parameters (EC50, Emax), but the specific quantitative PK parameters (CL, V, ka) are not listed in the provided evidence text. |

<sub>queue written 2026-11-23 20:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Desager_1995 | irrelevant | 1 | 0 | This is a review article summarizing PK-PD relationships for multiple antihistamines and lacks specific quantitative PK parameter values (CL, V, ka) for ebastine in the provided evidence. |
| PGx | Desager_1995 | not_relevant | 0 | 0 | The paper reviews PK/PD relationships but does not report effects of gene variants or genotypes on ebastine pharmacokinetics or pharmacodynamics. |
| PGx | Kang_2011 | not_relevant | 0 | 0 | The study investigates cardiac pharmacokinetics in rat isolated hearts without examining any gene variants or genotypes. |
| popPK | Ohtani_1999 | relevant | 8 | 0 | The study describes a PK-PD analysis of ebastine in rats and reports PD parameters (EC50, Emax), but the specific quantitative PK parameters (CL, V, ka) are not listed in the provided evidence text. |
| PGx | Ohtani_1999 | not_relevant | 0 | 0 | The paper investigates the PK/PD profile of ebastine in rats but does not report any pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Vatansever_2021 | irrelevant | 0 | 0 | Ebastine is tested as an in-vitro protease inhibitor, with no quantitative pharmacokinetic disposition parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bebastine%5D&amp;body=Drug%3A%20ebastine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ebastine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 12:00 UTC</sub>
