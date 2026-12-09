<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;perindopril&quot;}]"></div>

# perindopril

- **generic name:** perindopril
- **ATC codes:** `C09AA04`, `C09BA04`, `C09BB04`, `C09BX02`, `C10BX11`, `C10BX12`, `C10BX13`, `C10BX14`, `C10BX15`, `C10BX21`
- **DrugBank:** [DB00790](https://go.drugbank.com/drugs/DB00790) · **PubChem:** [CID 107807](https://pubchem.ncbi.nlm.nih.gov/compound/107807)
- **molar mass:** 368.4678 g/mol (C19H32N2O5) — DrugBank
- **groups:** approved, investigational

## About

Perindopril is a long-acting ACE inhibitor prescribed for arterial hypertension, congestive heart failure, and coronary artery disease. It is administered orally in tablet or capsule forms, with good absorption from the gut. This medication is widely used, including in Australia where it is among the most prescribed drugs.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q277785](https://www.wikidata.org/wiki/Q277785), [Wikipedia](https://en.wikipedia.org/wiki/Perindopril?oldid=1377082409) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| perindopril | parent | 368.468 | C19H32N2O5 | DrugBank | [107807](https://pubchem.ncbi.nlm.nih.gov/compound/107807) | Luo_2024, Parker_2005 |
| perindoprilat | metabolite | 340.42 | C17H28N2O5 | PubChem | [72022](https://pubchem.ncbi.nlm.nih.gov/compound/72022) | Parker_2005 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stomach, duodenum, jejunum, ileum, wal…</sub> | [Luo_2024_nlmixr2lib_pbpk](drugs/drug_perindopril/Perindopril_Luo2024_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Luo (2024) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Meyrier_1998_reference](drugs/drug_perindopril/Perindopril_Meyrier1998_reference.md) | — | parent + metabolite (no model) | 0 | Meyrier A et al., Fixed low-dose perindopril-indapamide c…, American journal of hyperte… (1998) | [10.1016/s0895-7061(98)00128-9](https://doi.org/10.1016/s0895-7061(98)00128-9) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Parker_2005_model_1](drugs/drug_perindopril/Perindopril_Parker2005_model_1.md) | — | 1-compartment (no model) | 4 | Parker E et al., The pharmacokinetics of perindoprilat i…, European journal of pharmac… (2005) | [10.1016/j.ejps.2005.05.006](https://doi.org/10.1016/j.ejps.2005.05.006) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ model_2](drugs/drug_perindopril/Perindopril_Parker2005_model_2.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ multiple_dose](drugs/drug_perindopril/Perindopril_Parker2005_multiple_dose.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ single_dose](drugs/drug_perindopril/Perindopril_Parker2005_single_dose.md) | — | 1-compartment (no model) | 5 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Croixmarie_2025_PAGE_SBP](drugs/drug_perindopril/pd_Croixmarie_2025_PAGE_SBP.md) | systolic BP ← Perindoprilat · indirect response — drug inhibits the production of systolic BP | — | Vincent Croixmarie et al., Comprehensive population PK/PD modeling…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Bellissant_1990_CEA](drugs/drug_perindopril/pd_Bellissant_1990_CEA.md) | plasma converting enzyme activity ← perindoprilat · delayed effect through an effect compartment | — | Bellissant E et al., [Modeling of the relation between plasm…, Archives des maladies du co… (1990) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CYP2C9** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_CYP2C9_safety.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ACE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Brugts_2011](drugs/drug_perindopril/pgx_Brugts_2011_ACE_Q100.md) | Brugts JJ et al., A pharmacogenetic analysis of determina…, Journal of hypertension (2011) | [10.1097/HJH.0b013e328341d117](https://doi.org/10.1097/HJH.0b013e328341d117) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **AGT** | `Q38` · E | target | [Brugts_2011](drugs/drug_perindopril/pgx_Brugts_2011_AGT_Q38.md) | Brugts JJ et al., A pharmacogenetic analysis of determina…, Journal of hypertension (2011) | [10.1097/HJH.0b013e328341d117](https://doi.org/10.1097/HJH.0b013e328341d117) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ATP6AP2 ((pro)renin receptor)** | `Q38` · E | target | [Brugts_2011](drugs/drug_perindopril/pgx_Brugts_2011_ATP6AP2_pro_renin_receptor_Q38.md) | Brugts JJ et al., A pharmacogenetic analysis of determina…, Journal of hypertension (2011) | [10.1097/HJH.0b013e328341d117](https://doi.org/10.1097/HJH.0b013e328341d117) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ACE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Ha_2000](drugs/drug_perindopril/pgx_Ha_2000_ACE_Q100.md) | Ha SK et al., ACE DD genotype is more susceptible tha…, Nephrology, dialysis, trans… (2000) | [10.1093/ndt/15.10.1617](https://doi.org/10.1093/ndt/15.10.1617) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ACE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Lin_2019](drugs/drug_perindopril/pgx_Lin_2019_ACE_Q100.md) | Lin P et al., The Effect of Angiotensin-Converting En…, Genetic testing and molecul… (2019) | [10.1089/gtmb.2018.0232](https://doi.org/10.1089/gtmb.2018.0232) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **BDKR** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Wu_2014](drugs/drug_perindopril/pgx_Wu_2014_BDKR_Q100.md) | Wu H et al., Genetic variation and gender determine…, Clinical science (London, E… (2014) | [10.1042/CS20130204](https://doi.org/10.1042/CS20130204) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ACE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_ACE_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ADRB1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_ADRB1_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **AGTR1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_AGTR1_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **APOC1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_APOC1_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **APOE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_APOE_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **BDKRB1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_BDKRB1_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CETP** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_CETP_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CLMN** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_CLMN_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q45` · fm | metabolism | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_CYP2C19_Q45.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_CYP2D6_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **HMGCR** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_HMGCR_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **PTGS1 (COX-1)** | `Q322` · IC50 | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_PTGS1_COX_1_Q322.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLCO1B1** | `Q22` · CL | transport | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_SLCO1B1_Q22.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **VKORC1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Yip_2013](drugs/drug_perindopril/pgx_Yip_2013_VKORC1_Q100.md) | Yip VL et al., Expanding role of pharmacogenomics in t…, American journal of cardiov… (2013) | [10.1007/s40256-013-0024-5](https://doi.org/10.1007/s40256-013-0024-5) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ACE** | `Q335` · slope | target | [de_2014](drugs/drug_perindopril/pgx_de_2014_ACE_Q335.md) | de Oliveira FF et al., Brain-penetrating angiotensin-convertin…, Journal of Alzheimer's dise… (2014) | [10.3233/JAD-132189](https://doi.org/10.3233/JAD-132189) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=perindopril).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` substrate | DrugBank actor |
| metabolism | blood | `BCHE` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` metabolism | PGx paper |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `BCHE` inhibitor, `CYP2C19` metabolism, `CYP2C9` safety_allele, `CYP2D6` metabolism, `SLCO1B1` transport | DrugBank actor |
| excretion | kidney | `SLC15A2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ACE (inhibitor), ACE (target), ADRB1 (target), AGT (target), AGTR1 (target), APOC1 (unknown), APOE (unknown), ATP6AP2 ((PRO)RENIN RECEPTOR) (target), BDKR (target), BDKRB1 (target), CETP (unknown), CLMN (unknown), HMGCR (target), PTGS1 (COX-1) (target), SFRP4 (inhibitor), VKORC1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:26 | 0:00 | 1/5/0 | 2/0/0 | 1/0/21 | 1,255/81 | einfracz / qwen3.8-27b | 19 | 15/3 | 5/14 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 32 returned
- **screened:** 20  ·  **relevant:** 3
- **records:** 6  ·  extracted 0  ·  needs review 1  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Laffont_2007_PAGE.pdf` | Laffont CM et al., Population pharmacokinetic analysis of…, PAGE (2007) | popPK | 9 |  |  | The study reports a population PK model for perindoprilat with qualitative descriptions of parameters (CL/F, V/F relationships to body weight) but contains no specific numeric values for clearance, volume, or rate constants in the provided text. |
| `Bellissant_2001.pdf` | Bellissant E et al., Pharmacokinetic-pharmacodynamic model f…, British journal of clinical… (2001) | pd | 5 | [10.1046/j.0306-5251.2001.01410.x](https://doi.org/10.1046/j.0306-5251.2001.01410.x) | [11453887](https://www.ncbi.nlm.nih.gov/pubmed/11453887) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Sennesael_1992.pdf` | Sennesael J et al., The pharmacokinetics of perindopril and…, British journal of clinical… (1992) | pd | 5 | [10.1111/j.1365-2125.1992.tb04006.x](https://doi.org/10.1111/j.1365-2125.1992.tb04006.x) | [1311597](https://www.ncbi.nlm.nih.gov/pubmed/1311597) | metadata signals extractable PD data (IC50) |
| `Zhou_2012.pdf` | Zhou X et al., Modeling of angiotensin II-angiotensin-…, Pharmacological research (2012) | pd | 4 | [10.1016/j.phrs.2012.04.001](https://doi.org/10.1016/j.phrs.2012.04.001) | [22513176](https://www.ncbi.nlm.nih.gov/pubmed/22513176) | metadata signals extractable PD data (turnovermodel) |

<sub>queue written 2026-12-08 06:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Anfinogenova_2024 | not_relevant | 0 | 0 | The paper analyzes drug-drug interactions (aspirin + ACE inhibitors) in electronic health records and does not report any pharmacogenomic effects or gene variants. |
| PGx | Bahi_2004 | not_relevant | 0 | 0 | The study investigates the physiological effects of perindopril in rats but does not report any pharmacogenomic analysis or gene variant effects on PK/PD parameters. |
| popPK | Bellissant_2001 | irrelevant | 0 | 0 | no_text gate: only 148 chars of text extracted (&lt; 400) |
| PGx | Brugts_2009 | not_relevant | 0 | 0 | The paper is a study design/rationale document for a future pharmacogenetic study and does not report any results or effects. |
| PGx | Brugts_2010 | not_relevant | 0 | 0 | The study reports a pharmacogenomic effect on clinical outcomes (cardiovascular events), not on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Brugts_2010_2 | not_relevant | 0 | 0 | The paper is a review discussing the feasibility of pharmacogenetic profiling for clinical outcomes (cardiovascular events) and does not report specific pharmacokinetic or pharmacodynamic parameter changes for perindopril. |
| PGx | Brugts_2011 | not_relevant | 4 | 2 | The study reports that genetic polymorphisms modified blood pressure response to perindopril, but the differences were small and did not remain significant after permutation analysis, failing to establish a robust pharmacogenomic effect. |
| popPK | Croixmarie_2025_PAGE | relevant | 10 | 0 | The paper is a population PK/PD study for perindopril (via its active metabolite perindoprilat), but the abstract describes the model structure without providing specific numeric parameter values (CL, V, etc.). |
| PGx | Ding_2000 | not_relevant | 2 | 0 | The paper is a review discussing ethnic differences and mentions the ACE I/D polymorphism, but it does not report specific pharmacogenomic effect sizes for perindopril PK/PD parameters. |
| PGx | Duke_2003 | not_relevant | 0 | 0 | The study is an animal model investigation of drug efficacy and cardiovascular structure, containing no human genetic data or pharmacogenomic analysis. |
| popPK | Fang_1996 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of endothelial reactivity in rat aorta, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Laffont_2007_PAGE | relevant | 9 | 1 | The study reports a population PK model for perindoprilat with qualitative descriptions of parameters (CL/F, V/F relationships to body weight) but contains no specific numeric values for clearance, volume, or rate constants in the provided text. |
| popPK | Lees_1987 | relevant | 9 | 2 | The study reports the pharmacokinetics of S-9780 (the active metabolite of perindopril) using a three-compartment model and provides a terminal half-life, but specific clearance and volume values are not explicitly listed in the text. |
| PGx | Luzum_2016 | not_relevant | 2 | 0 | The paper discusses pharmacogenetic risk scores and cost-effectiveness but does not report specific gene variant effects on perindopril PK/PD parameters. |
| popPK | Morgan_1997 | irrelevant | 1 | 0 | The paper is a clinical review discussing blood pressure control strategies and mentions perindopril's pharmacokinetics qualitatively (T:P ratio) but provides no quantitative PK parameter values. |
| PD | Morgan_1997 | not_relevant | 0 | 0 |  |
| PGx | Oemrawsingh_2016 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on clinical outcomes (cardiovascular events), not on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Sennesael_1992 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| PGx | Sun_2009 | not_relevant | 0 | 0 | The paper focuses on the metabolic pathways of indapamide by CYP3A4 and does not report pharmacogenomic effects on the PK/PD of perindopril. |
| popPK | Wiel_2004 | irrelevant | 0 | 0 | The study is a mechanistic/physiological investigation of endothelial function and hemostasis in rabbits, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for perindopril. |
| PD | Wiel_2004 | not_relevant | 2 | 1 | Animal study with a single fixed perindopril dose comparing groups; Emax values refer to vascular relaxation responses, not a drug exposure- or dose-response relationship, so no drug PD parameters are extractable. |
| PGx | Yip_2013 | not_relevant | 2 | 0 | The paper is a review that mentions perindopril only to state that ACE gene polymorphisms were not associated with blood pressure reduction, without reporting specific quantitative PK/PD effect sizes or fitted parameters. |
| popPK | Zhou_2012 | irrelevant | 1 | 0 | The study models the pharmacodynamics of Ang II and Ang-(1-7) in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of perindopril itself. |
| PGx | de_2014 | not_relevant | 2 | 5 | The paper reports a pharmacogenomic effect on a clinical outcome (cognitive decline/MMSE scores) rather than a specific pharmacokinetic or pharmacodynamic parameter of perindopril. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bperindopril%5D&amp;body=Drug%3A%20perindopril%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_perindopril%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 06:55 UTC</sub>
