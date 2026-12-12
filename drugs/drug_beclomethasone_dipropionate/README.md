<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;beclomethasone dipropionate&quot;}]"></div>

# beclomethasone dipropionate

- **generic name:** beclomethasone dipropionate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00394](https://go.drugbank.com/drugs/DB00394) · **PubChem:** [CID 21700](https://pubchem.ncbi.nlm.nih.gov/compound/21700)
- **molar mass:** 521.042 g/mol (C28H37ClO7) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Beclomethasone dipropionate is a second-generation[A179842] synthetic corticosteroid and diester of beclomethasone, which is structurally similar to [dexamethasone].[L6871] It is a prodrug of an active metabolite beclomethasone 17-monopropionate (17-BMP)[A179839] which acts on the glucocorticoid receptor to mediates its therapeutic action. Beclomethasone dipropionate itself posesses weak glucocorticoid receptor binding affinity and is rapidly converted into 17-BMP upon administration.[A179839] Formulations for oral inhalation, intranasal, and topical use are available for beclomethasone dipropionate. Beclomethasone dipropionate became first available in a pressurized metered-dose inhaler in 1972 and later in a dry powder inhaler and an aqueous nasal spray.[A179839] Due to its anti-inflammatory, antipruritic, and anti-allergy properties, beclomethasone dipropionate is used in various inflammatory conditions, such as asthma, allergic rhinitis, and dermatoses to reduce symptoms. When inhaled, it is proposed that beclomethasone dipropionate remains active locally in the lung without causing significant side effects associated with systemic corticosteroids.[A180010] Compared to earlier corticosteroids such as [dexamethasone] and [prednisolone], beclomethasone dipropionate is reported to be less irritating to the nasal mucosa with a longer duration of action when administered intranasally.[A179848]

**Indication.** Indicated for oral inhalation use in the maintenance treatment of asthma as prophylactic therapy in patients 5 years of age and older. The aerosol form of beclomethasone diproprionate is not indicated for the relief of acute bronchospasm.[L6871]

Indicated for intranasal use to relieve the symptoms of seasonal or perennial allergic and nonallergic (vasomotor) rhinitis and prevent the recurrence of nasal polyps following surgical removal.[L6880]

Indicated for the relief of the inflammatory and pruritic manifestations of corticosteroid-responsive dermatoses in patients 13 years of age and older.[L10782] Corticosteroid-responsive dermatoses include psoriasis, contact dermatitis (dermatitis venenata), atopic dermatitis (infantile eczema, allergic dermatitis), neurodermatitis (lichen simplex chronicus, lichen planus, eczema, eczematous dermatitis), intertrigo, dyshidroses (pompholyx), seborrheic dermatitis, exfoliative dermatitis, solar dermatitis, stasis dermatitis, and anogenital and senile pruritus.[L6886]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00394">DrugBank DB00394</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| beclomethasone 17-monopropionate | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Shao_2021_reference](drugs/drug_beclomethasone_dipropionate/BeclomethasoneDipropionate_Shao2021_reference.md) | — | parent + metabolite (no model) | 0 | Shao J et al., Semi-mechanistic PK/PD model to assess…, European journal of pharmac… (2021) | [10.1016/j.ejps.2021.105699](https://doi.org/10.1016/j.ejps.2021.105699) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Shao_2021_RO](drugs/drug_beclomethasone_dipropionate/pd_Shao_2021_RO.md) | receptor occupancy ← beclomethasone 17-monopropionate · inhibition effect | — | Shao J et al., Semi-mechanistic PK/PD model to assess…, European journal of pharmac… (2021) | [10.1016/j.ejps.2021.105699](https://doi.org/10.1016/j.ejps.2021.105699) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=beclomethasone_dipropionate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inducer/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inducer/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` inducer | DrugBank actor |
| metabolism | liver | `CYP3A4` inducer/substrate, `CYP3A5` inducer, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor | DrugBank actor |
| metabolism | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | small intestine | `CYP3A4` inducer/substrate, `CYP3A5` inducer | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inducer/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inducer/substrate, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ESRRA (modulator), ESRRB (modulator), ESRRG (modulator), NR3C1 (target), SERPINA6 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 22:02 | 1:58 | 0/1/0 | 1/0/0 | 0/0/0 | 61,726/8,611 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 45 matched, 15 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shao_2021.pdf` | Shao J et al., Semi-mechanistic PK/PD model to assess…, European journal of pharmac… (2021) | popPK | 9 | [10.1016/j.ejps.2021.105699](https://doi.org/10.1016/j.ejps.2021.105699) | [33444744](https://pubmed.ncbi.nlm.nih.gov/33444744) | The paper reports a semi-mechanistic PK/PD model for beclomethasone dipropionate and its metabolite in rats, providing specific quantitative parameters such as dissolution rate constants and permeabilities, although core disposition parameters like clearance (CL) and volume of distribution (V) are not explicitly listed in the abstract text. |
| `Teramoto_2006.pdf` | Teramoto T et al., Pharmacokinetics of beclomethasone dipr…, Allergology international :… (2006) | popPK | 7 | [10.2332/allergolint.55.317](https://doi.org/10.2332/allergolint.55.317) | [17075274](https://pubmed.ncbi.nlm.nih.gov/17075274) | The study reports quantitative non-compartmental PK parameters (AUC, Cmax, t1/2) for BDP measured via its major metabolite 17-monopropionate in humans. |

<sub>queue written 2026-12-11 22:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cechin_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic pharmacology assay measuring NF-kB transrepression potency, not a pharmacokinetic study reporting disposition parameters (CL, V, ka, etc.). |
| popPK | Daley-Yates_2004 | irrelevant | 1 | 0 | The study is a PK/PD modeling exercise on corticosteroid exposure and growth velocity, not a pharmacokinetic parameter estimation study for beclomethasone dipropionate; no PK parameters for BD are reported. |
| popPK | Fugazzola_2012 | irrelevant | 0 | 0 | The study is an ex-vivo mechanistic investigation of bronchoconstriction in lung slices, not a pharmacokinetic study, and reports no PK parameters (CL, V, etc.). |
| popPK | Jolling_2017_PAGE | irrelevant | 4 | 0 | The study models the metabolite (B17MP) rather than the parent drug (BDP) itself, and specific quantitative PK parameter values (CL, V, etc.) are not present in the provided abstract text, only qualitative covariate impacts and exposure ratios. |
| popPK | Kelly_1998 | irrelevant | 2 | 0 | The paper is a qualitative review discussing general PK properties and potency rankings without reporting specific quantitative disposition parameters or numeric values. |
| popPK | Seeto_2000 | irrelevant | 0 | 0 | The study is in-vitro mechanistic research measuring potency (EC50) and receptor affinity, not pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Terzano_2005 | irrelevant | 0 | 0 | The study is an in vitro formulation and permeation experiment using diffusion cells, not a pharmacokinetic study reporting quantitative disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbeclomethasone_dipropionate%5D&amp;body=Drug%3A%20beclomethasone_dipropionate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_beclomethasone_dipropionate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 22:01 UTC</sub>
