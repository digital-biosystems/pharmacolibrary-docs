<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01C&quot;,&quot;href&quot;:&quot;atc/C01C.md&quot;},{&quot;label&quot;:&quot;dopamine&quot;}]"></div>

# dopamine

- **generic name:** dopamine
- **ATC codes:** `C01CA04`
- **DrugBank:** [DB00988](https://go.drugbank.com/drugs/DB00988) · **PubChem:** [CID 681](https://pubchem.ncbi.nlm.nih.gov/compound/681)
- **molar mass:** 153.1784 g/mol (C8H11NO2) — DrugBank
- **groups:** approved, investigational

## About

Dopamine is an adrenergic and dopaminergic agent used to treat bradycardia, kidney disease, and neurogenic shock. It is administered by intravenous injection. It is an approved medication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q170304](https://www.wikidata.org/wiki/Q170304), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dopamine | parent | 153.178 | C8H11NO2 | DrugBank | [681](https://pubchem.ncbi.nlm.nih.gov/compound/681) | Dias_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, dopamine, auc_dopamine, mo…</sub> | [Dias_2024_nlmixr2lib_quetiapine_rat](drugs/drug_dopamine/Dopamine_Dias2024_nlmixr2lib_quetiapine_rat.md) | — | nonlinear / manual (no model) | 0 | Dias BB et al., Pharmacokinetic/pharmacodynamic modelin…, CPT: pharmacometrics & syst… (2024) | [10.1002/psp4.13107](https://doi.org/10.1002/psp4.13107) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Buchta_2017_AHP](drugs/drug_dopamine/pd_Buchta_2017_AHP.md) | AHP ← dopamine · direct sigmoid Emax (Hill) effect | — | Buchta WC et al., Dopamine terminals from the ventral teg…, Physiological reports (2017) | [10.14814/phy2.13198](https://doi.org/10.14814/phy2.13198) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Buchta_2017_SFA](drugs/drug_dopamine/pd_Buchta_2017_SFA.md) | SFA ← dopamine · direct sigmoid Emax (Hill) effect | — | Buchta WC et al., Dopamine terminals from the ventral teg…, Physiological reports (2017) | [10.14814/phy2.13198](https://doi.org/10.14814/phy2.13198) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Eugene_2016_SVR](drugs/drug_dopamine/pd_Eugene_2016_SVR.md) | systemic vascular resistance ← dopamine · direct sigmoid Emax (Hill) effect | — | Eugene AR, The influences of nitric oxide, epineph…, Hospital chronicles = Nosok… (2016) | [10.2015/hc.v11i1.736](https://doi.org/10.2015/hc.v11i1.736) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span> | [Fischer_2020_F](drugs/drug_dopamine/pd_Fischer_2020_F.md) | cytosolic calcium rise ← dopamine · direct Emax (saturable) effect | — | Fischer T et al., Dopamine-induced calcium signaling in o…, Scientific reports (2020) | [10.1038/s41598-020-57462-4](https://doi.org/10.1038/s41598-020-57462-4) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Hoerbelt_2015_DA_evoked_currents](drugs/drug_dopamine/pd_Hoerbelt_2015_DA_evoked_currents.md) | DA-evoked currents ← dopamine · direct sigmoid Emax (Hill) effect | — | Hoerbelt P et al., Dopamine directly modulates GABAA recep…, The Journal of neuroscience… (2015) | [10.1523/JNEUROSCI.4390-14.2015](https://doi.org/10.1523/JNEUROSCI.4390-14.2015) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Hoerbelt_2015_GABA_evoked_currents](drugs/drug_dopamine/pd_Hoerbelt_2015_GABA_evoked_currents.md) | GABA-evoked currents ← dopamine · direct sigmoid Emax (Hill) effect | — | Hoerbelt P et al., Dopamine directly modulates GABAA recep…, The Journal of neuroscience… (2015) | [10.1523/JNEUROSCI.4390-14.2015](https://doi.org/10.1523/JNEUROSCI.4390-14.2015) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Mitchell_2025_current_amplitude](drugs/drug_dopamine/pd_Mitchell_2025_current_amplitude.md) | current amplitude ← dopamine · direct sigmoid Emax (Hill) effect | — | Mitchell EL et al., Characterisation of an unusual nicotini…, Communications biology (2025) | [10.1038/s42003-025-09143-z](https://doi.org/10.1038/s42003-025-09143-z) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Wang_2016_PAGE_CSCs](drugs/drug_dopamine/pd_Wang_2016_PAGE_CSCs.md) | CSCs ← dopamine · disease-progression model | — | Siyuan Wang et al., An integrated PK/PD model to link the f…, PAGE (2016) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CYP2C9** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Cacabelos_2017](drugs/drug_dopamine/pgx_Cacabelos_2017_CYP2C9_safety.md) | Cacabelos R, Parkinson's Disease: From Pathogenesis…, International journal of mo… (2017) | [10.3390/ijms18030551](https://doi.org/10.3390/ijms18030551) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q27` · CL/F | metabolism | [Cacabelos_2017](drugs/drug_dopamine/pgx_Cacabelos_2017_CYP2C19_Q27.md) | Cacabelos R, Parkinson's Disease: From Pathogenesis…, International journal of mo… (2017) | [10.3390/ijms18030551](https://doi.org/10.3390/ijms18030551) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q27` · CL/F | metabolism | [Cacabelos_2017](drugs/drug_dopamine/pgx_Cacabelos_2017_CYP2D6_Q27.md) | Cacabelos R, Parkinson's Disease: From Pathogenesis…, International journal of mo… (2017) | [10.3390/ijms18030551](https://doi.org/10.3390/ijms18030551) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A4/5** | `Q27` · CL/F | metabolism | [Cacabelos_2017](drugs/drug_dopamine/pgx_Cacabelos_2017_CYP3A4_5_Q27.md) | Cacabelos R, Parkinson's Disease: From Pathogenesis…, International journal of mo… (2017) | [10.3390/ijms18030551](https://doi.org/10.3390/ijms18030551) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **DRD2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Masellis_2016](drugs/drug_dopamine/pgx_Masellis_2016_DRD2_Q100.md) | Masellis M et al., Dopamine D2 receptor gene variants and…, Brain : a journal of neurol… (2016) | [10.1093/brain/aww109](https://doi.org/10.1093/brain/aww109) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLC6A3** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Zastrozhin_2017](drugs/drug_dopamine/pgx_Zastrozhin_2017_SLC6A3_Q100.md) | Zastrozhin MS et al., Pharmacodynamic genetic polymorphisms a…, Pharmacogenomics and person… (2017) | [10.2147/PGPM.S140700](https://doi.org/10.2147/PGPM.S140700) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dopamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A5` inhibitor | DrugBank actor |
| distribution | liver | `SLC22A3` inhibitor | DrugBank actor |
| distribution | placenta | `SLC22A3` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| metabolism | brain | `COMT` substrate, `CYP2D6` metabolism, `MAOA` substrate, `MAOB` substrate | DrugBank actor |
| metabolism | kidney | `COMT` substrate | DrugBank actor |
| metabolism | liver | `COMT` substrate, `CYP2C19` metabolism, `CYP2C9` safety_allele, `CYP2D6` metabolism, `MAOA` substrate, `SLC22A1` substrate | DrugBank actor |
| metabolism | platelet | `MAOB` substrate | DrugBank actor |
| metabolism | small intestine | `MAOA` substrate | DrugBank actor |
| excretion | kidney | `SLC22A2` inhibitor/substrate, `SLC22A5` inhibitor | DrugBank actor |
| — | brain | `SLC6A4` inhibitor | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CYP3A4/5 (metabolism), DBH (substrate), DBH (target), DRD1 (target), DRD2 (target), DRD3 (target), DRD4 (target), DRD5 (target), HTR1A (inhibitory allosteric modulator), HTR3A (inhibitory allosteric modulator), HTR3B (inhibitory allosteric modulator), HTR7 (inhibitory allosteric modulator), POU5F1 (substrate), SLC18A2 (unknown), SLC6A2 (inhibitor), SLC6A3 (inducer), SLC6A3 (transport), SOD1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 18:51 | 0:14 | 1/0/0 | 8/0/0 | 1/0/5 | 6,300/1,921 | einfracz / qwen3.8-27b | 59 | 16/50 | 54/5 | 0 |

## Coverage

- **PubMed hits:** 7814 matched, 231 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_43 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hao_2017.pdf` | Hao F et al., Pharmacokinetic-Pharmacodynamic Modelin…, Pharmaceutical research (2017) | pd | 5 | [10.1007/s11095-016-2071-5](https://doi.org/10.1007/s11095-016-2071-5) | [27975187](https://www.ncbi.nlm.nih.gov/pubmed/27975187) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Johnson_2014.pdf` | Johnson M et al., Dopamine D2 receptor occupancy as a pre…, Pharmaceutical research (2014) | pd | 5 | [10.1007/s11095-014-1358-7](https://doi.org/10.1007/s11095-014-1358-7) | [24792824](https://www.ncbi.nlm.nih.gov/pubmed/24792824) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Olsen_2008.pdf` | Olsen CK et al., Using pharmacokinetic-pharmacodynamic m…, European journal of pharmac… (2008) | pd | 5 | [10.1016/j.ejphar.2008.02.005](https://doi.org/10.1016/j.ejphar.2008.02.005) | [18325493](https://www.ncbi.nlm.nih.gov/pubmed/18325493) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Shimizu_2017.pdf` | Shimizu S et al., Target-Site Investigation for the Plasm…, Drug metabolism and disposi… (2017) | pd | 5 | [10.1124/dmd.116.072306](https://doi.org/10.1124/dmd.116.072306) | [27836941](https://www.ncbi.nlm.nih.gov/pubmed/27836941) | metadata signals extractable PD data (PKPD) |
| `Shimizu_2019.pdf` | Shimizu R et al., Pharmacokinetic-Pharmacodynamic Modelin…, The Journal of pharmacology… (2019) | pd | 5 | [10.1124/jpet.118.252262](https://doi.org/10.1124/jpet.118.252262) | [30674560](https://www.ncbi.nlm.nih.gov/pubmed/30674560) | metadata signals extractable PD data (PharmacodynamicModel) |
| `van_2017.pdf` | van den Brink WJ et al., Multivariate pharmacokinetic/pharmacody…, European journal of pharmac… (2017) | pd | 5 | [10.1016/j.ejps.2017.08.031](https://doi.org/10.1016/j.ejps.2017.08.031) | [28882765](https://www.ncbi.nlm.nih.gov/pubmed/28882765) | metadata signals extractable PD data (PKPD) |
| `Ahn_1979.pdf` | Ahn HS et al., Interaction of LSD and other hallucinog…, Brain research (1979) | pd | 4 | [10.1016/0006-8993(79)90757-1](https://doi.org/10.1016/0006-8993(79)90757-1) | [104775](https://www.ncbi.nlm.nih.gov/pubmed/104775) | metadata signals extractable PD data (EC50) |
| `Arneric_1994.pdf` | Arneric SP et al., (S)-3-methyl-5-(1-methyl-2-pyrrolidinyl…, The Journal of pharmacology… (1994) | pd | 4 |  | [7518514](https://www.ncbi.nlm.nih.gov/pubmed/7518514) | metadata signals extractable PD data (EC50) |
| `Ayyar_2019.pdf` | Ayyar VS et al., Indirect pharmacodynamic models for res…, Journal of pharmacokinetics… (2019) | pd | 4 | [10.1007/s10928-019-09620-z](https://doi.org/10.1007/s10928-019-09620-z) | [30694437](https://www.ncbi.nlm.nih.gov/pubmed/30694437) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Badio_1994.pdf` | Badio B et al., Epibatidine, a potent analgetic and nic…, Molecular pharmacology (1994) | pd | 4 |  | [8183234](https://www.ncbi.nlm.nih.gov/pubmed/8183234) | metadata signals extractable PD data (EC50) |
| `Boja_1989.pdf` | Boja JW et al., [3H]cocaine binding and inhibition of […, European journal of pharmac… (1989) | pd | 4 | [10.1016/0014-2999(89)90524-4](https://doi.org/10.1016/0014-2999(89)90524-4) | [2625137](https://www.ncbi.nlm.nih.gov/pubmed/2625137) | metadata signals extractable PD data (IC50) |
| `Contreras_1990.pdf` | Contreras PC et al., GBR-12909 and fluspirilene potently inh…, Life sciences (1990) | pd | 4 | [10.1016/0024-3205(90)90446-x](https://doi.org/10.1016/0024-3205(90)90446-x) | [1980329](https://www.ncbi.nlm.nih.gov/pubmed/1980329) | metadata signals extractable PD data (IC50) |
| `De_2022.pdf` | De Luca MA et al., Pharmacological characterization of nov…, Neuropharmacology (2022) | pd | 4 | [10.1016/j.neuropharm.2022.109263](https://doi.org/10.1016/j.neuropharm.2022.109263) | [36154843](https://www.ncbi.nlm.nih.gov/pubmed/36154843) | metadata signals extractable PD data (EC50) |
| `Eugene_2017.pdf` | Eugene AR et al., A pharmacodynamic modelling and simulat…, Nordic journal of psychiatry (2017) | pd | 4 | [10.1080/08039488.2017.1314011](https://doi.org/10.1080/08039488.2017.1314011) | [28486094](https://www.ncbi.nlm.nih.gov/pubmed/28486094) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Frey_1989.pdf` | Frey JM et al., Chronic haloperidol administration incr…, Brain research (1989) | pd | 4 | [10.1016/0006-8993(89)90087-5](https://doi.org/10.1016/0006-8993(89)90087-5) | [2548662](https://www.ncbi.nlm.nih.gov/pubmed/2548662) | metadata signals extractable PD data (EC50) |
| `Heikkila_1984.pdf` | Heikkila RE et al., Behavioral properties of GBR 12909, GBR…, European journal of pharmac… (1984) | pd | 4 | [10.1016/0014-2999(84)90483-7](https://doi.org/10.1016/0014-2999(84)90483-7) | [6237922](https://www.ncbi.nlm.nih.gov/pubmed/6237922) | metadata signals extractable PD data (IC50) |
| `Madras_1998.pdf` | Madras BK et al., Altropane, a SPECT or PET imaging probe…, Synapse (New York, N.Y.) (1998) | pd | 4 | [10.1002/(SICI)1098-2396(199806)29:2&lt;93::AID-SYN1&gt;3.0.CO;2-5](https://doi.org/10.1002/(SICI)1098-2396(199806)29:2<93::AID-SYN1>3.0.CO;2-5) | [9593100](https://www.ncbi.nlm.nih.gov/pubmed/9593100) | metadata signals extractable PD data (IC50) |
| `Martres_1985.pdf` | Martres MP et al., Localisation and pharmacological charac…, European journal of pharmac… (1985) | pd | 4 | [10.1016/0014-2999(85)90131-1](https://doi.org/10.1016/0014-2999(85)90131-1) | [2935411](https://www.ncbi.nlm.nih.gov/pubmed/2935411) | metadata signals extractable PD data (IC50) |
| `Mehvar_1987.pdf` | Mehvar R et al., Concentration-effect relationships of t…, Journal of pharmaceutical s… (1987) | pd | 4 | [10.1002/jps.2600760610](https://doi.org/10.1002/jps.2600760610) | [3625491](https://www.ncbi.nlm.nih.gov/pubmed/3625491) | metadata signals extractable PD data (Concentration-effect) |
| `Newman-Tancredi_1997.pdf` | Newman-Tancredi A et al., Noradrenaline and adrenaline are high a…, European journal of pharmac… (1997) | pd | 4 | [10.1016/s0014-2999(96)00985-5](https://doi.org/10.1016/s0014-2999(96)00985-5) | [9042615](https://www.ncbi.nlm.nih.gov/pubmed/9042615) | metadata signals extractable PD data (EC50) |
| `Newman-Tancredi_2008.pdf` | Newman-Tancredi A et al., Agonist and antagonist properties of an…, The international journal o… (2008) | pd | 4 | [10.1017/S1461145707008061](https://doi.org/10.1017/S1461145707008061) | [17897483](https://www.ncbi.nlm.nih.gov/pubmed/17897483) | metadata signals extractable PD data (Emax) |
| `Rosenberg_1987.pdf` | Rosenberg PH et al., Differential effect of tetracaine and b…, Pain (1987) | pd | 4 | [10.1016/0304-3959(87)91040-2](https://doi.org/10.1016/0304-3959(87)91040-2) | [3614961](https://www.ncbi.nlm.nih.gov/pubmed/3614961) | metadata signals extractable PD data (IC50) |
| `Rowell_1999.pdf` | Rowell PP et al., Ergocryptine and other ergot alkaloids…, Journal of animal science (1999) | pd | 4 | [10.2527/1999.7771800x](https://doi.org/10.2527/1999.7771800x) | [10438027](https://www.ncbi.nlm.nih.gov/pubmed/10438027) | metadata signals extractable PD data (EC50) |
| `Saveanu_2006.pdf` | Saveanu A et al., Somatostatin and dopamine-somatostatin…, Neuroendocrinology (2006) | pd | 4 | [10.1159/000095536](https://doi.org/10.1159/000095536) | [17047391](https://www.ncbi.nlm.nih.gov/pubmed/17047391) | metadata signals extractable PD data (EC50) |
| `Suzuki_1993.pdf` | Suzuki Y et al., Effects of pituitary adenylate cyclase…, Regulatory peptides (1993) | pd | 4 | [10.1016/0167-0115(93)90426-9](https://doi.org/10.1016/0167-0115(93)90426-9) | [7901874](https://www.ncbi.nlm.nih.gov/pubmed/7901874) | metadata signals extractable PD data (EC50) |
| `Van_1999.pdf` | Van Bergen P et al., Hemoglobin and iron-evoked oxidative st…, Free radical research (1999) | pd | 4 | [10.1080/10715769900301201](https://doi.org/10.1080/10715769900301201) | [10630686](https://www.ncbi.nlm.nih.gov/pubmed/10630686) | metadata signals extractable PD data (EC50) |
| `Yanovsky_2011.pdf` | Yanovsky Y et al., L-Dopa activates histaminergic neurons, The Journal of physiology (2011) | pd | 4 | [10.1113/jphysiol.2010.203257](https://doi.org/10.1113/jphysiol.2010.203257) | [21242252](https://www.ncbi.nlm.nih.gov/pubmed/21242252) | metadata signals extractable PD data (EC50) |
| `Zhang_2015.pdf` | Zhang B et al., Functional importance of two conserved…, Cellular signalling (2015) | pd | 4 | [10.1016/j.cellsig.2015.07.006](https://doi.org/10.1016/j.cellsig.2015.07.006) | [26186971](https://www.ncbi.nlm.nih.gov/pubmed/26186971) | metadata signals extractable PD data (Emax) |
| `Bishop_2024.pdf` | Bishop JR et al., Dopamine Transporter and CYP2D6 Gene Re…, Journal of child and adoles… (2024) | pgx | 8 | [10.1089/cap.2024.0069](https://doi.org/10.1089/cap.2024.0069) | [39387268](https://www.ncbi.nlm.nih.gov/pubmed/39387268) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Crist_2018.pdf` | Crist RC et al., Pharmacogenetic analysis of opioid depe…, The American journal of dru… (2018) | pgx | 8 | [10.1080/00952990.2017.1420795](https://doi.org/10.1080/00952990.2017.1420795) | [29333880](https://www.ncbi.nlm.nih.gov/pubmed/29333880) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Fu_2023.pdf` | Fu D et al., Personalizing atomoxetine dosing in chi…, European journal of clinica… (2023) | pgx | 8 | [10.1007/s00228-022-03449-1](https://doi.org/10.1007/s00228-022-03449-1) | [36645468](https://www.ncbi.nlm.nih.gov/pubmed/36645468) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Kraemmer_2016.pdf` | Kraemmer J et al., Clinical-genetic model predicts inciden…, Journal of neurology, neuro… (2016) | pgx | 8 | [10.1136/jnnp-2015-312848](https://doi.org/10.1136/jnnp-2015-312848) | [27076492](https://www.ncbi.nlm.nih.gov/pubmed/27076492) | metadata signals extractable PGX data (COMT, PK/PD-context) |
| `Moses_2020.pdf` | Moses TEH et al., Heroin delay discounting and impulsivit…, Addiction biology (2020) | pgx | 8 | [10.1111/adb.12777](https://doi.org/10.1111/adb.12777) | [31192519](https://www.ncbi.nlm.nih.gov/pubmed/31192519) | metadata signals extractable PGX data (COMT, PK/PD-context) |
| `Nyberg_1995.pdf` | Nyberg S et al., A PET study of D2 and 5-HT2 receptor oc…, Psychopharmacology (1995) | pgx | 8 | [10.1007/BF02246302](https://doi.org/10.1007/BF02246302) | [7545821](https://www.ncbi.nlm.nih.gov/pubmed/7545821) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Han_2024.pdf` | Han L et al., Insights into the population pharmacoki…, Expert review of clinical p… (2024) | pgx | 7 | [10.1080/17512433.2023.2295428](https://doi.org/10.1080/17512433.2023.2295428) | [38108086](https://www.ncbi.nlm.nih.gov/pubmed/38108086) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kaye_2000.pdf` | Kaye CM et al., Clinical pharmacokinetics of ropinirole, Clinical pharmacokinetics (2000) | pgx | 7 | [10.2165/00003088-200039040-00001](https://doi.org/10.2165/00003088-200039040-00001) | [11069211](https://www.ncbi.nlm.nih.gov/pubmed/11069211) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Nomoto_2005.pdf` | Nomoto M et al., [Inter- and intraindividual pharmacokin…, Rinsho shinkeigaku = Clinic… (2005) | pgx | 7 |  | [16447756](https://www.ncbi.nlm.nih.gov/pubmed/16447756) | metadata signals extractable PGX data (COMT, PK/PD-context) |
| `Paulzen_2011.pdf` | Paulzen M et al., Augmentative effects of fluvoxamine on…, Pharmacopsychiatry (2011) | pgx | 7 | [10.1055/s-0031-1284426](https://doi.org/10.1055/s-0031-1284426) | [21979923](https://www.ncbi.nlm.nih.gov/pubmed/21979923) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Sasabe_2021.pdf` | Sasabe H et al., In vitro evaluations for pharmacokineti…, Xenobiotica; the fate of fo… (2021) | pgx | 7 | [10.1080/00498254.2021.1897898](https://doi.org/10.1080/00498254.2021.1897898) | [33663326](https://www.ncbi.nlm.nih.gov/pubmed/33663326) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Bodenmann_2009.pdf` | Bodenmann S et al., Pharmacogenetics of modafinil after sle…, Clinical pharmacology and t… (2009) | pgx | 5 | [10.1038/clpt.2008.222](https://doi.org/10.1038/clpt.2008.222) | [19037200](https://www.ncbi.nlm.nih.gov/pubmed/19037200) | metadata signals extractable PGX data (COMT) |
| `Perkovic_2018.pdf` | Perkovic MN et al., Catechol-O-methyltransferase, Cognition…, Current Alzheimer research (2018) | pgx | 5 | [10.2174/1567205015666171212094229](https://doi.org/10.2174/1567205015666171212094229) | [29231139](https://www.ncbi.nlm.nih.gov/pubmed/29231139) | metadata signals extractable PGX data (COMT) |
| `Sprague_2021.pdf` | Sprague BN et al., Catechol-O-methyltransferase (COMT) pol…, Journal of the American Ger… (2021) | pgx | 5 | [10.1111/jgs.17351](https://doi.org/10.1111/jgs.17351) | [34231207](https://www.ncbi.nlm.nih.gov/pubmed/34231207) | metadata signals extractable PGX data (COMT) |
| `Zakharyan_2020.pdf` | Zakharyan R et al., Association of Genetic Variants of Dopa…, Archives of medical research (2020) | pgx | 5 | [10.1016/j.arcmed.2019.12.011](https://doi.org/10.1016/j.arcmed.2019.12.011) | [32086104](https://www.ncbi.nlm.nih.gov/pubmed/32086104) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-12-07 18:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd-AlGhafar_2026 | irrelevant | 0 | 0 | The paper describes a spectrofluorimetric method for caffeic acid and curcumin, not a pharmacokinetic study of dopamine. |
| PD | Abd-AlGhafar_2026 | not_relevant | 0 | 0 | The paper describes analytical methods for quantifying caffeic acid and curcumin, not pharmacodynamic or exposure-response relationships for dopamine. |
| popPK | Acquas_1989 | irrelevant | 0 | 0 | The study investigates the behavioral effects of a dopamine receptor antagonist (SCH 23390) on place conditioning, not the pharmacokinetics of dopamine itself. |
| popPK | Acquas_1994 | irrelevant | 0 | 0 | The study investigates the behavioral effects of dopamine D1 receptor antagonists on conditioned place preference, not the pharmacokinetic disposition of dopamine itself. |
| popPK | Aggarwal_2017 | irrelevant | 0 | 0 | The paper describes in vitro assays for dopamine transporter function (uptake kinetics, inhibition) rather than pharmacokinetic disposition parameters (CL, V, t1/2) in a biological system. |
| PD | Aggarwal_2017 | not_relevant | 0 | 0 | The text describes in vitro protocols for measuring transporter kinetics (Km, Vmax, IC50) but does not report specific numeric PD parameters or exposure-response relationships for dopamine in a biological system. |
| popPK | Ahn_1979 | irrelevant | 0 | 0 | no_text gate: only 123 chars of text extracted (&lt; 400) |
| PD | Ahn_1979 | not_relevant | 0 | 0 | The paper investigates the interaction of LSD with dopamine-sensitive adenylate cyclase in primate brain tissue, which is a biochemical/pharmacological mechanism study, not a pharmacokinetic/pharmacodynamic (PK/PD) or exposure-response analysis in a physiological context. |
| popPK | Arauz_2026 | irrelevant | 0 | 0 | The study investigates the effects of dopamine reuptake inhibitors on exercise performance and fatigue, not the pharmacokinetic disposition parameters (CL, V, etc.) of dopamine itself. |
| popPK | Arneric_1994 | irrelevant | 0 | 0 | no_text gate: only 169 chars of text extracted (&lt; 400) |
| PD | Arneric_1994 | not_relevant | 0 | 0 | The paper characterizes a cholinergic ligand (ABT 418) and does not report pharmacodynamic or exposure-response data for dopamine. |
| popPK | Awah_2024 | irrelevant | 0 | 0 | The paper describes a gene therapy for breast cancer in mice and does not involve the drug dopamine or its pharmacokinetics. |
| PD | Awah_2024 | not_relevant | 0 | 0 | The paper describes a novel mRNA-targeting therapy for breast cancer and does not involve dopamine or report any pharmacodynamic exposure-response or dose-response parameters. |
| PD | Ayyar_2019 | not_relevant | 3 | 1 | The paper is a theoretical/methodological study on indirect response models with circadian rhythms; while it mentions dopamine transporter inhibitors, it does not report specific numeric PD parameters (Emax, EC50, etc.) for dopamine in the provided text. |
| popPK | Badio_1994 | irrelevant | 0 | 0 | no_text gate: only 53 chars of text extracted (&lt; 400) |
| PD | Badio_1994 | not_relevant | 0 | 0 | The paper focuses on epibatidine, not dopamine, and does not report a pharmacodynamic or exposure-response relationship for dopamine. |
| PGx | Banks_2024 | not_relevant | 2 | 0 | The paper discusses DRD3 SNPs as biomarkers for opioid use disorder and the mechanism of D3R modulators, but it does not report a pharmacogenomic effect on the PK or PD parameters of dopamine itself (e.g., specific changes in dopamine clearance or concentration due to genotype). |
| PGx | Berryhill_2013 | not_relevant | 0 | 0 | The paper investigates the effect of genetic polymorphisms on cognitive performance (working memory), not on the pharmacokinetic or pharmacodynamic parameters of an administered dopamine drug. |
| PGx | Bishop_2024 | not_relevant | 5 | 2 | The study reports genetic effects on clinical treatment response (ADHD symptoms) rather than specific pharmacokinetic or pharmacodynamic parameters of dopamine itself. |
| PGx | Bitler_1986 | not_relevant | 0 | 0 | The paper studies the effect of an HPRT deficiency on dopamine metabolism in cell lines, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of an administered drug. |
| PGx | Bodenmann_2009 | not_relevant | 5 | 2 | The paper reports a pharmacogenomic effect on pharmacodynamic outcomes (cognitive performance/subjective state) rather than a specific PK or PD parameter of dopamine itself (e.g., dopamine concentration, receptor binding). |
| PGx | Brandl_2014 | not_relevant | 0 | 0 | The paper is a review of antipsychotic pharmacogenetics and does not report specific pharmacokinetic or pharmacodynamic parameters of dopamine itself. |
| PGx | Brar_2023 | not_relevant | 0 | 0 | The paper characterizes the pharmacokinetics and pharmacodynamics of deutetrabenazine and valbenazine metabolites but does not report any pharmacogenomic effects (gene variants) on these parameters. |
| popPK | Brown_1985 | irrelevant | 0 | 0 | The study is a pharmacological comparison of receptor agonist potencies (EC50/ED20) for dopexamine and dopamine, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Buchta_2017 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of dopamine's neuromodulatory effects on neuronal excitability, not a pharmacokinetic study of dopamine disposition. |
| PGx | Buervenich_2000 | not_relevant | 0 | 0 | The paper reports an association between ADH alleles and Parkinson's disease risk, not a pharmacogenomic effect on the PK or PD parameters of a specific drug. |
| PGx | Burdina_2021 | not_relevant | 0 | 0 | The paper studies the effect of Wolbachia bacterial strains on Drosophila heat stress resistance and dopamine metabolism, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a dopamine drug. |
| PGx | Butler_2016 | not_relevant | 0 | 0 | The paper is a review of genes associated with schizophrenia and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on dopamine. |
| PGx | Candiotti_2020 | not_relevant | 2 | 1 | The text is a review abstract discussing the general role of genetics in PONV and mentions dopamine polymorphisms, but it does not report specific quantitative pharmacokinetic or pharmacodynamic parameter changes for dopamine or its drugs. |
| PGx | Cappelletti_2023 | not_relevant | 0 | 0 | The paper investigates the effect of a viral infection (SARS-CoV-2) on dopamine production, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chahine_2024 | irrelevant | 0 | 0 | The paper is a clinical study of LRRK2-associated parkinsonism focusing on alpha-synuclein biomarkers and clinical progression, not a pharmacokinetic study of dopamine. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper describes the construction of artificial protocells and uses dopamine as a substrate for polymerization in an in-vitro enzymatic reaction, not as a drug for pharmacokinetic analysis. |
| PD | Contreras_1990 | not_relevant | 0 | 0 | The paper reports in vitro binding affinity (IC50) for sigma receptors, not a pharmacodynamic exposure-response or dose-response relationship for dopamine. |
| PGx | Costa_2019 | not_relevant | 0 | 0 | The paper is a general review of bupropion's PK/PD and mentions pharmacogenetics only as a topic for future consideration, without reporting specific gene-variant effects on dopamine parameters. |
| PGx | Crisafulli_2011 | not_relevant | 0 | 0 | The paper is a review of pharmacogenetics for antidepressants and does not report specific pharmacokinetic or pharmacodynamic parameters for dopamine. |
| PGx | Crist_2018 | not_relevant | 0 | 0 | The study investigates pharmacogenomic effects on methadone and buprenorphine, not dopamine. |
| popPK | Cutter_2025 | irrelevant | 0 | 0 | The paper is a review of sesquiterpenes for cancer and neurodegenerative diseases and does not contain pharmacokinetic data for dopamine. |
| PD | Cutter_2025 | not_relevant | 0 | 0 | The paper is a review of sesquiterpenes and does not report any pharmacodynamic or exposure-response data for dopamine. |
| PGx | Daniels_1995 | not_relevant | 0 | 0 | The study investigates genetic associations with schizophrenia susceptibility, not the effect of genotypes on dopamine pharmacokinetic or pharmacodynamic parameters. |
| popPK | De_2022 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| PD | De_2022 | not_relevant | 0 | 0 | The paper characterizes synthetic opioids (isotonitazene, etc.) and does not report any pharmacodynamic or exposure-response data for dopamine. |
| PGx | Delini-Stula_1995 | not_relevant | 0 | 0 | The paper reviews the GABA hypothesis of schizophrenia and benzodiazepine mechanisms, but does not report pharmacogenomic effects on dopamine PK/PD parameters. |
| popPK | Dias_2024 | irrelevant | 0 | 0 | The study models the pharmacodynamics of dopamine (DA) as a response to quetiapine, not the pharmacokinetics of dopamine as a dosed drug. |
| popPK | Dingemanse_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of moclobemide and selegiline, using dopamine metabolites (DOPAC) only as pharmacodynamic biomarkers, not as the subject drug for PK modeling. |
| PD | Dingemanse_1996 | not_relevant | 3 | 2 | The study reports qualitative changes in PD biomarkers (DHPG, DOPAC) and maximum effects/AUCs but does not provide a concentration-effect model or numeric PD parameters (Emax, EC50) for dopamine. |
| PGx | Dipanwita_2022 | not_relevant | 0 | 0 | The paper reports an association between DRD4 polymorphisms and Parkinson's Disease risk, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Erwin_1993 | not_relevant | 0 | 0 | The paper studies cocaine pharmacogenetics and reports differences in dopamine receptor binding, but does not report pharmacokinetic or pharmacodynamic parameters of dopamine itself. |
| popPK | Eugene_2017 | irrelevant | 0 | 0 | no_text gate: only 139 chars of text extracted (&lt; 400) |
| popPK | Faggin_1990 | irrelevant | 0 | 0 | The study investigates the neurochemical release of dopamine induced by neurotensin, not the pharmacokinetic disposition parameters (clearance, volume, etc.) of dopamine as a drug. |
| popPK | Fischer_2020 | irrelevant | 0 | 0 | The study investigates dopamine-induced calcium signaling in astrocytes (mechanistic/neuroscience) and does not report pharmacokinetic disposition parameters such as clearance or volume of distribution. |
| popPK | Franchi_2022 | irrelevant | 0 | 0 | The study investigates the behavioral effects of cabergoline (a dopamine agonist) on dairy cows, not the pharmacokinetics of dopamine itself. |
| popPK | Frey_1989 | irrelevant | 0 | 0 | The study investigates GABA receptor binding and neuronal responsiveness in rats following haloperidol administration, with no pharmacokinetic parameters reported for dopamine. |
| PGx | Fu_2023 | not_relevant | 2 | 0 | The paper is a review of atomoxetine pharmacokinetics and pharmacogenomics, not a study reporting a specific pharmacogenomic effect on dopamine PK/PD parameters. |
| PGx | Funae_2003 | not_relevant | 0 | 0 | The paper describes the expression and metabolic activity of CYP2D isoforms in the brain but does not report a pharmacogenomic effect of a specific gene variant on a PK or PD parameter of dopamine. |
| PGx | Geers_2020 | not_relevant | 0 | 0 | The study investigates the association between ABCB1 polymorphisms and the adverse effect of hyperprolactinaemia, not the pharmacokinetic or pharmacodynamic parameters of dopamine itself. |
| popPK | Guzy_2017_PAGE | irrelevant | 1 | 0 | The study models the pharmacokinetics of L-DOPA, treating dopamine as a metabolite generated via extravascular formation, rather than performing a population PK study of dopamine administered as the subject drug. |
| popPK | Hai_2016 | irrelevant | 0 | 0 | The study focuses on serotonin transport via molecular fMRI, and dopamine is only mentioned as a comparator for a transporter blocker, with no PK parameters reported. |
| popPK | Han_2024 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| PGx | Han_2024 | not_relevant | 0 | 0 | The paper reviews the pharmacokinetics and pharmacodynamics of quetiapine, not dopamine, and does not report pharmacogenomic effects on dopamine parameters. |
| popPK | Hao_2017 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| popPK | Hartvig_1988 | irrelevant | 0 | 0 | The study investigates receptor binding of dopamine antagonists (raclopride, etc.) in monkeys, not the pharmacokinetics of dopamine itself. |
| PGx | Haustein_1990 | not_relevant | 0 | 0 | The paper describes a clinical case of adrenergic urticaria and does not report any pharmacogenomic effects on dopamine PK/PD parameters. |
| popPK | Hedges_2020 | irrelevant | 0 | 0 | The study investigates the chemical kinetics of dopamine melanogenesis (oxidation/polymerization) in vitro and ex vivo, not pharmacokinetic disposition parameters like clearance or volume of distribution. |
| PD | Heikkila_1984 | not_relevant | 3 | 2 | The paper reports in vitro IC50 values for dopamine uptake inhibition but lacks in vivo exposure-response or dose-response modeling with numeric PD parameters for the behavioral effects. |
| popPK | Higashi_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for brexpiprazole, not dopamine. |
| popPK | Hjorth_2020 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on striatal microcircuits in mice, not a pharmacokinetic study of dopamine. |
| popPK | Hoerbelt_2015 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of dopamine's direct modulatory effects on GABA A receptors, not a pharmacokinetic study of dopamine disposition. |
| popPK | Hoffman_2016 | irrelevant | 1 | 0 | The study focuses on in vitro/in vivo microdialysis and voltammetry modeling of dopamine release and uptake kinetics, not systemic pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Hopkins_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dasotraline, not dopamine. |
| popPK | Hume_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radioligand raclopride, not dopamine, and dopamine is only used as a modulator of binding. |
| PGx | Jang_2024 | not_relevant | 0 | 0 | The study investigates genetic associations with blepharospasm risk and response to botulinum neurotoxin, not the pharmacokinetics or pharmacodynamics of dopamine. |
| popPK | Johnson_2011 | irrelevant | 0 | 0 | The study models the pharmacokinetics of olanzapine (a dopamine D2 receptor antagonist) in rats, not the pharmacokinetics of dopamine itself. |
| popPK | Johnson_2014 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| PGx | Kaler_1995 | not_relevant | 0 | 0 | The paper reports on the efficacy of copper therapy in Menkes disease and mentions dopamine-beta-hydroxylase levels, but it does not report a pharmacogenomic effect on the PK or PD parameters of dopamine itself. |
| PGx | Kay_1991 | not_relevant | 0 | 0 | The paper is a review of schizophrenia subtypes and pathophysiology, not a pharmacogenomic study of dopamine PK/PD. |
| popPK | Kaya_2026 | irrelevant | 0 | 0 | The study focuses on in silico pharmacokinetic properties of flavonoids (myricetin, galangin, kaempferol, quercetin) and does not involve the drug dopamine. |
| PD | Kaya_2026 | not_relevant | 0 | 0 | The paper is an in silico study of flavonoids from bee products and contains no data, analysis, or mention of dopamine or any pharmacodynamic/exposure-response relationship. |
| popPK | Kaye_2000 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| PGx | Kaye_2000 | not_relevant | 0 | 0 | The paper describes the general clinical pharmacokinetics of ropinirole and does not report pharmacogenomic effects on dopamine PK/PD parameters. |
| PGx | Kerwin_1994 | not_relevant | 0 | 0 | The text is an introduction discussing general factors influencing neuroleptic response and does not report specific pharmacogenomic effects on dopamine PK/PD parameters. |
| PGx | Kim_2005 | not_relevant | 0 | 0 | The study investigates the effect of dopamine transporter polymorphisms on the clinical response to antipsychotics (haloperidol/risperidone), not on the pharmacokinetics or pharmacodynamics of dopamine itself. |
| PD | Kimko_1999 | not_relevant | 2 | 0 | The text is a review that qualitatively discusses the dose-response relationship and mentions dopamine as a mechanism, but it does not report any numeric PD parameters, concentration-effect curves, or specific exposure-response data for dopamine or methylphenidate. |
| PGx | Kraemmer_2016 | not_relevant | 2 | 5 | The paper reports genetic prediction of impulse control disorder risk (a clinical outcome/adverse event), not a change in a specific pharmacokinetic or pharmacodynamic parameter of dopamine. |
| popPK | Kurosawa_1991 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of dopamine's receptor-mediated effects on guinea pig gastric smooth muscle, not a pharmacokinetic study. |
| PGx | Lambert_2024 | not_relevant | 0 | 0 | The study reports associations between genetic variants and the clinical outcome of opioid overdose, not direct changes in pharmacokinetic or pharmacodynamic parameters of dopamine. |
| PGx | Landolt_2019 | not_relevant | 0 | 0 | The text is a general introduction to sleep-wake pharmacogenetics and does not report specific gene-variant effects on dopamine PK/PD parameters. |
| popPK | Le_2018 | irrelevant | 0 | 0 | The paper is a behavioral study on effort-based decision-making in Parkinson's disease, not a pharmacokinetic study of dopamine. |
| popPK | Levine_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiotracer 11C-raclopride for PET imaging, not the disposition of the drug dopamine itself. |
| PGx | Liepert_2013 | not_relevant | 0 | 0 | The study examines the association between COMT genotype and clinical rehabilitation outcomes (BI/RMA scores) in stroke patients, not the pharmacokinetic or pharmacodynamic parameters of a specific administered drug. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a metabolic modeling study of phenylketonuria where dopamine is only mentioned as a neurotransmitter in the model, not as the subject drug for PK analysis. |
| PGx | Loonen_2019 | not_relevant | 2 | 0 | The paper is a theoretical review discussing the pathogenesis of tardive dyskinesia and does not report experimental data on how specific gene variants alter the pharmacokinetic or pharmacodynamic parameters of dopamine. |
| PD | Madras_1998 | not_relevant | 3 | 2 | The paper reports in vitro binding affinity (IC50, KD) for an imaging probe, which is a pharmacological property but not a pharmacodynamic exposure-response or dose-response relationship for the drug's therapeutic effect. |
| PGx | Maes_2021 | not_relevant | 0 | 0 | The paper reports an association between DTNBP1 variants and the clinical outcome of tardive dyskinesia, not a change in a specific pharmacokinetic or pharmacodynamic parameter of dopamine. |
| popPK | Malén_2024 | irrelevant | 0 | 0 | The study investigates dopamine receptor availability using PET imaging, not the pharmacokinetic disposition parameters (clearance, volume, etc.) of the drug dopamine. |
| popPK | Mannal_2021 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological analysis of dopamine's effect on neuronal firing rates in mouse brain slices, not a pharmacokinetic study of dopamine disposition. |
| popPK | Mao_2023 | irrelevant | 0 | 0 | The study is a systematic review of olanzapine pharmacokinetics, not dopamine, and dopamine is only mentioned as a receptor target for PD modeling. |
| PGx | Martineau_1994 | not_relevant | 0 | 0 | The study reports no significant association between gene variants and dopamine metabolite levels, and dopamine is not treated as a drug with PK/PD parameters in this context. |
| PGx | Mayer_2025 | not_relevant | 0 | 0 | The paper investigates the mechanism of a dopamine transporter variant and the effect of a kappa opioid receptor antagonist on dopamine signaling, but it does not report a pharmacogenomic effect on the PK or PD of a specific therapeutic drug. |
| PGx | Messiha_1991 | not_relevant | 4 | 2 | The paper reports a genotype-treatment interaction on brain amine levels (PD) in mice, but it does not report a specific pharmacokinetic or pharmacodynamic parameter of dopamine itself (e.g., dopamine concentration, clearance, or receptor binding) as the primary endpoint, nor does it provide fitted effect sizes. |
| popPK | Meyer_2020 | irrelevant | 0 | 0 | The paper describes a nanotheranostic platform using Dopa decarboxylase to produce dopamine for receptor activation, not a pharmacokinetic study of dopamine disposition. |
| PGx | Milosavljević_2023 | not_relevant | 0 | 0 | The paper reports a neurodevelopmental phenotype in a transgenic mouse model, not a pharmacokinetic or pharmacodynamic effect of a drug. |
| popPK | Mishra_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clozapine and its interaction with ECT, not the pharmacokinetic parameters of dopamine itself. |
| PGx | Mishra_2026 | not_relevant | 0 | 0 | The paper models the effect of ECT-induced inflammation on clozapine PK/PD, not the effect of a gene variant/genotype. |
| popPK | Missale_1988 | irrelevant | 0 | 0 | The study is a mechanistic investigation of dopamine's pharmacological effects on aldosterone secretion in adrenal cells, not a pharmacokinetic study of dopamine disposition. |
| popPK | Mitchell_2025 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological and molecular dynamics characterization of a honey bee nicotinic acetylcholine receptor, not a pharmacokinetic study of dopamine disposition. |
| PD | Moral-Zamorano_2021 | not_relevant | 0 | 0 | The paper investigates the thermoresponsive properties of a polymer containing dopamine methacrylamide, not the pharmacodynamics of the drug dopamine. |
| PGx | Moses_2020 | not_relevant | 0 | 0 | The study examines the effect of genetic variants on behavioral outcomes (delay discounting and impulsivity) rather than pharmacokinetic or pharmacodynamic parameters of dopamine. |
| PGx | Mouawad_2025 | not_relevant | 2 | 0 | The paper is a review of antidepressant-induced weight gain mechanisms and mentions CYP2C19 status only as a general risk factor, without reporting specific pharmacogenomic effects on dopamine PK/PD parameters. |
| popPK | Murata_1990 | relevant | 9 | 2 | The study reports a pharmacokinetic compartment model for dopamine in dogs, but the specific numeric parameter values are not present in the provided text evidence. |
| popPK | Möller_2014 | irrelevant | 0 | 0 | The paper describes the synthesis and receptor binding properties of dopamine receptor agonists, not the pharmacokinetics of the drug dopamine itself. |
| popPK | Müller_2014 | irrelevant | 0 | 0 | The paper is a review of rasagiline (a MAO-B inhibitor) for Parkinson's disease and does not report pharmacokinetic parameters for dopamine itself. |
| PD | Müller_2014 | not_relevant | 1 | 0 | The text is a narrative review discussing the clinical role of rasagiline and does not report any specific pharmacokinetic or pharmacodynamic data, models, or numeric parameters. |
| PGx | Nanko_1994 | not_relevant | 0 | 0 | The paper reports a lack of association between dopamine receptor gene polymorphisms and Parkinson's disease susceptibility, not a pharmacogenomic effect on the PK or PD of a specific drug. |
| popPK | Neef_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of apomorphine, not dopamine. |
| PD | Neef_1999 | not_relevant | 2 | 0 | The text is a qualitative review describing general PK properties and the existence of dose-effect curves, but it does not provide specific numeric PD parameters, data points, or a fitted model for apomorphine. |
| popPK | Nemoto_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for blonanserin, not dopamine. |
| PGx | Nemoto_2025 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics of blonanserin based on age and food status, but does not report any pharmacogenomic effects (gene variants) on dopamine or blonanserin PK parameters. |
| popPK | Newman-Tancredi_1997 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| PD | Newman-Tancredi_1997 | not_relevant | 0 | 0 | The paper discusses the affinity of noradrenaline and adrenaline at dopamine D4 receptors, which is a pharmacological binding property, but does not report a pharmacodynamic (exposure-response or dose-response) relationship for dopamine itself with numeric PD parameters. |
| popPK | Newman-Tancredi_2008 | irrelevant | 0 | 0 | no_text gate: only 153 chars of text extracted (&lt; 400) |
| PGx | Nomoto_2005 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic variations due to food, drug interactions, and renal function, but does not report any effects of gene variants or genotypes on dopamine or its precursors. |
| popPK | Noriyama_2026 | irrelevant | 0 | 0 | The study is a clinical trial of brexpiprazole (an antipsychotic) in schizophrenia patients and does not report pharmacokinetic parameters for dopamine. |
| PGx | Nuntamool_2017 | not_relevant | 2 | 5 | The study reports associations between DRD2 genotypes and clinical outcomes (PD) for risperidone, not for dopamine itself. |
| popPK | Olsen_2008 | irrelevant | 0 | 0 | no_text gate: only 129 chars of text extracted (&lt; 400) |
| PD | Olsen_2008 | not_relevant | 0 | 0 | The paper focuses on antipsychotics, not dopamine, and does not report PD parameters for dopamine. |
| popPK | Omoboyowa_2024 | irrelevant | 0 | 0 | The paper is a computational study on PDE-5 inhibitors from a plant and does not involve dopamine pharmacokinetics. |
| PD | Omoboyowa_2024 | not_relevant | 0 | 0 | The paper is a computational study (docking, MD, QSAR) on PDE-5 inhibitors from a plant and does not report any pharmacodynamic or exposure-response data for dopamine. |
| popPK | Owolabi_2024 | irrelevant | 0 | 0 | The study investigates the antimicrobial potential of plant extracts against Salmonella Typhi and does not involve dopamine pharmacokinetics. |
| PD | Owolabi_2024 | not_relevant | 0 | 0 | The paper investigates antimicrobial activity of plant extracts against bacteria using MIC/MBC and molecular docking, which is unrelated to pharmacodynamic modeling of dopamine. |
| PGx | Pagerols_2017 | not_relevant | 2 | 5 | The study reports associations between gene variants and clinical efficacy/tolerability (binary outcomes), not specific pharmacokinetic or pharmacodynamic parameters of dopamine. |
| PGx | Park_2020 | not_relevant | 0 | 0 | The paper describes dopamine as an aryl hydrocarbon receptor agonist and its effect on enzyme induction, but does not report any pharmacogenomic effects (gene variants) on dopamine's pharmacokinetics or pharmacodynamics. |
| PGx | Patel_2023 | not_relevant | 0 | 0 | The paper is a general review of cariprazine's pharmacology and clinical efficacy, mentioning CYP enzymes but not reporting specific pharmacogenomic effects of gene variants on PK/PD parameters. |
| popPK | Paudel_2019 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological and in-silico investigation of eckol's receptor binding, not a pharmacokinetic study of dopamine disposition. |
| PGx | Paulzen_2011 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (fluvoxamine inhibiting duloxetine metabolism) rather than a pharmacogenomic effect of a gene variant on dopamine PK/PD. |
| popPK | Periclou_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cariprazine and its metabolites, not for the drug dopamine. |
| PGx | Periclou_2021 | not_relevant | 0 | 0 | The paper reports that CYP2D6 metabolizer status was not associated with changes in exposure levels for cariprazine, indicating no pharmacogenomic effect. |
| PGx | Perkovic_2018 | not_relevant | 0 | 0 | The paper discusses the association between COMT polymorphisms and cognitive outcomes in Alzheimer's Disease, but does not report pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Perlstein_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for risperidone (TV-46000), not dopamine; dopamine is only mentioned as a receptor target for occupancy modeling. |
| popPK | Perlstein_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for olanzapine (TV-44749), not dopamine. |
| popPK | Pich_1986 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats investigating anxiety models, not a pharmacokinetic study of dopamine. |
| popPK | Pifl_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of dopamine release mechanisms in transfected cells, not a pharmacokinetic study of dopamine disposition. |
| PGx | Rasheed_2020 | not_relevant | 0 | 0 | The study investigates the effect of resveratrol on dopamine levels and CYP2D6 activity in a pesticide-induced Parkinsonism model, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of a specific drug. |
| popPK | Ren_2024 | irrelevant | 0 | 0 | The study investigates dopamine transporter (DAT) binding via SPECT imaging in Parkinson's disease, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug dopamine. |
| PGx | Roomaney_2022 | not_relevant | 0 | 0 | The study investigates the association between genetic variants and neurocognitive outcomes in HIV, not the pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| PD | Rothman_1993 | not_relevant | 1 | 0 | The paper reports in vitro binding affinities (IC50) and a qualitative behavioral observation (increased motoric activity) but does not provide a quantitative exposure-response or dose-response analysis with numeric PD parameters. |
| PGx | Rovira_2022 | not_relevant | 0 | 0 | The paper reports a gene-environment interaction affecting the risk of schizophrenia, not a pharmacokinetic or pharmacodynamic parameter of a specific drug. |
| PGx | Ryabinin_2022 | not_relevant | 0 | 0 | The paper studies Wolbachia genotypes in Drosophila and mentions dopamine metabolism intensity but does not report a pharmacogenomic effect on the PK/PD of a specific drug. |
| popPK | Sachs_2023 | irrelevant | 0 | 0 | The study evaluates the efficacy of cariprazine (a dopamine receptor agonist) for depression and does not report pharmacokinetic parameters for the drug dopamine itself. |
| PGx | Sasabe_2021 | not_relevant | 0 | 0 | The paper reports in vitro drug-drug interaction potential (CYP/transporter inhibition) of brexpiprazole, not the effect of a gene variant on the PK/PD of dopamine or brexpiprazole. |
| popPK | Saveanu_2006 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| PD | Saveanu_2006 | not_relevant | 0 | 0 | The paper focuses on the design and binding affinity of dual-ligand compounds for somatostatin and dopamine receptors, not on pharmacodynamic exposure-response or dose-response relationships in a biological system. |
| popPK | Schaub_2020 | irrelevant | 0 | 0 | The paper describes a cheminformatics tool for deglycosylation and does not contain any pharmacokinetic data for dopamine. |
| PD | Schaub_2020 | not_relevant | 0 | 0 | The paper describes a cheminformatics tool for the in silico removal of sugar moieties from natural product structures and contains no pharmacodynamic or exposure-response data for dopamine. |
| popPK | Schoffelmeer_1994 | irrelevant | 0 | 0 | The study is a receptor binding and functional assay (in vitro) measuring affinity (Ki, EC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Schumacher_2025 | irrelevant | 0 | 0 | The paper investigates Parkinson's disease progression and alpha-synuclein biomarkers, not the pharmacokinetics of the drug dopamine. |
| PGx | Seeman_1993 | not_relevant | 0 | 0 | The paper reports on dopamine receptor levels in schizophrenia, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Sharafshah_2025 | not_relevant | 0 | 0 | The paper is an in silico study on GLP-1 agonists and addiction/suicide pathways, not a pharmacogenomic study of dopamine PK/PD parameters. |
| PGx | Shepherd_2002 | not_relevant | 0 | 0 | The study investigates the association between dopamine receptor gene polymorphisms and migraine susceptibility, not the effect of these variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Shimizu_2017 | irrelevant | 0 | 0 | no_text gate: only 160 chars of text extracted (&lt; 400) |
| PD | Shimizu_2017 | not_relevant | 0 | 0 | The paper analyzes the pharmacokinetic-pharmacodynamic relationship for risperidone and paliperidone, not dopamine. |
| popPK | Shimizu_2019 | irrelevant | 0 | 0 | no_text gate: only 153 chars of text extracted (&lt; 400) |
| popPK | Shino_1991 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the dopamine receptor agonist E4101, not for the drug dopamine itself. |
| popPK | Silva-Reis_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and pharmacological evaluation of D2 receptor modulators, not the pharmacokinetics of dopamine. |
| popPK | Singthong_2026 | irrelevant | 0 | 0 | The paper is a network pharmacology study of a Thai herbal formula and does not report pharmacokinetic parameters for dopamine. |
| PD | Singthong_2026 | not_relevant | 0 | 0 | The paper is a network pharmacology prediction study for a herbal formula and does not report any experimental PK/PD data, exposure-response relationships, or numeric PD parameters for dopamine. |
| PGx | Smallridge_1989 | not_relevant | 0 | 0 | The paper studies thyroid hormone resistance and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of dopamine. |
| popPK | Soliakov_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of dopamine release from synaptosomes, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Soufsaf_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methylphenidate and the pharmacodynamics of dopamine transporter occupancy, not the pharmacokinetic disposition parameters of dopamine itself. |
| PGx | Sprague_2021 | not_relevant | 0 | 0 | The paper investigates the effect of a COMT polymorphism on gait speed (a behavioral/functional outcome), not on the pharmacokinetic or pharmacodynamic parameters of a specific dopamine drug. |
| popPK | Stevens_2023 | irrelevant | 0 | 0 | The paper is a systematic review on nanoparticle delivery of flavonoids and does not involve dopamine pharmacokinetics. |
| PD | Stevens_2023 | not_relevant | 0 | 0 | The paper is a systematic review of flavonoid nanoparticles and does not report any pharmacodynamic or exposure-response data for dopamine. |
| popPK | Suhara_1991 | irrelevant | 0 | 0 | The study measures dopamine receptor binding parameters (K1, k3, k4) using a PET ligand, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug dopamine itself. |
| PGx | Sundaram_1989 | not_relevant | 0 | 0 | The paper studies the correlation of sulfotransferase enzyme activities between tissues, not the effect of a specific gene variant on the PK/PD of dopamine. |
| popPK | Suzuki_1993 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| PD | Suzuki_1993 | not_relevant | 0 | 0 | The paper focuses on the cardiovascular effects of PACAP, not dopamine, and does not report any dopamine exposure-response or dose-response relationships. |
| popPK | Toulorge_2011 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of nicotine on dopamine neurons in vitro, not the pharmacokinetics of the drug dopamine. |
| popPK | Trüssel_2026 | irrelevant | 0 | 0 | The study is a clinical trial analyzing motor recovery outcomes (FMA scores) after stroke using levodopa, and does not report any pharmacokinetic parameters (CL, V, etc.) for dopamine or levodopa. |
| popPK | Tsukita_2026 | irrelevant | 0 | 0 | The study investigates clinical motor reserve and dopamine transporter imaging in Parkinson's disease, not the pharmacokinetic disposition parameters of the drug dopamine. |
| PGx | Turčin_2016 | not_relevant | 2 | 5 | The study reports associations between ADORA polymorphisms and clinical symptoms/adverse effects (PD outcomes), but does not report changes in pharmacokinetic parameters or specific quantitative pharmacodynamic parameters of dopamine itself. |
| PGx | Tyndale_1991 | not_relevant | 0 | 0 | The paper characterizes the inhibition of CYP2D6 by cocaine and confirms its identity with hepatic CYP2D6, but it does not report how a specific gene variant or genotype alters the pharmacokinetic or pharmacodynamic parameters of dopamine. |
| popPK | Van_1999 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| PD | Van_1999 | not_relevant | 0 | 0 | The paper focuses on oxidative stress and protection by bile pigments, manganese, and S-nitrosoglutathione, with no mention of dopamine pharmacodynamics or exposure-response relationships. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | The paper is a review of the plant Tecomella undulata and does not contain any pharmacokinetic data for dopamine. |
| PD | Vats_2025 | not_relevant | 0 | 0 | The paper is a review of the plant Tecomella undulata and does not report any pharmacodynamic or exposure-response data for dopamine. |
| PGx | Ventura_2001 | not_relevant | 0 | 0 | The paper studies endogenous dopamine responses to stress in inbred mouse strains, not the pharmacokinetics or pharmacodynamics of an exogenous drug. |
| popPK | Vogt_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and metabolic stability of cariprazine analogues, not the pharmacokinetics of dopamine. |
| PD | Vogt_2026 | not_relevant | 1 | 2 | The paper reports in vitro receptor binding affinity (Ki) and intrinsic activity (Emax) for a new drug candidate, but does not report a pharmacokinetic-pharmacodynamic (PK/PD) model or exposure-response relationship in vivo. |
| popPK | Wang_2016_PAGE | irrelevant | 2 | 0 | Dopamine is used as a pharmacological agent in a xenograft study, but no quantitative PK parameters (CL, V, etc.) are reported for it in the evidence. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis and fungicidal activity of dopamine derivatives, not the pharmacokinetics of dopamine itself. |
| popPK | Wang_2023_2 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of allosteric modulators on the dopamine D1 receptor, not a pharmacokinetic study of dopamine disposition. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates striatal dopamine transporter (DAT) binding in Parkinson's disease using SPECT imaging, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug dopamine. |
| popPK | Weaver_2020 | irrelevant | 0 | 0 | The study evaluates the efficacy of solriamfetol (a dopamine reuptake inhibitor) on quality of life in sleep apnea patients and does not report pharmacokinetic parameters for dopamine. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The study investigates the mechanisms of a traditional Chinese medicine decoction in mice and does not report pharmacokinetic parameters for dopamine. |
| PD | Wei_2025 | not_relevant | 0 | 0 | The paper investigates a traditional Chinese medicine decoction (Ganmai Dazao) and does not report any pharmacodynamic or exposure-response data for dopamine. |
| popPK | White_1991 | irrelevant | 0 | 0 | The study investigates the behavioral effects (conditioned place preference) of dopamine receptor agonists, not the pharmacokinetic disposition parameters of dopamine itself. |
| PGx | Wilcox_2022 | not_relevant | 0 | 0 | The paper investigates the effects of manganese exposure and Huntington's disease genotype on dopamine dynamics, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Wong_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of raclopride, a dopamine D2 receptor antagonist, not the pharmacokinetics of dopamine itself. |
| PGx | Wongpaiboonwattana_2022 | not_relevant | 0 | 0 | The paper reports an association between a DBH gene polymorphism and Autism Spectrum Disorder (a disease phenotype), not a change in the pharmacokinetic or pharmacodynamic parameters of dopamine as a drug. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study investigates biomarkers (CSF sTREM2/YKL-40) and dopamine transporter availability in Parkinson's disease, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug dopamine. |
| popPK | Yanovsky_2011 | irrelevant | 0 | 0 | no_text gate: only 38 chars of text extracted (&lt; 400) |
| PD | Yanovsky_2011 | not_relevant | 0 | 0 | The paper focuses on the activation of histaminergic neurons by L-Dopa, likely in a physiological or electrophysiological context, and does not report a pharmacokinetic/pharmacodynamic (PK/PD) model or numeric exposure-response parameters for dopamine. |
| popPK | Yao_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sulpiride and dexamethasone, not dopamine; dopamine is only mentioned as a comparator in the discussion. |
| PD | Youdim_1986 | not_relevant | 1 | 0 | The paper reports enzyme kinetics (Km, IC50) for monoamine oxidase activity, not a pharmacodynamic exposure-response or dose-response relationship for dopamine as a drug effect. |
| PGx | Zakharyan_2020 | not_relevant | 0 | 0 | The paper reports genetic associations with schizophrenia disease status and clinical features, not the effect of genotypes on the pharmacokinetic or pharmacodynamic parameters of dopamine. |
| popPK | Zhuang_2018 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of histamine on dopamine receptor-expressing neurons in rats, not the pharmacokinetics of the drug dopamine. |
| PD | Zhuang_2018 | not_relevant | 0 | 0 | The paper reports concentration-response curves and EC50 values for histamine, not dopamine, and does not provide numeric PD parameters for dopamine. |
| PGx | de_2004 | not_relevant | 0 | 0 | The paper discusses MDMA pharmacology and mentions CYP2D6 polymorphisms, but it does not report a pharmacogenomic effect on the PK or PD parameters of dopamine itself. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | no_text gate: only 40 chars of text extracted (&lt; 400) |
| PD | unknown_2015 | not_relevant | 0 | 0 | The provided text is only a header for a poster session and contains no scientific content, data, or PD parameters. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 7 chars of text extracted (&lt; 400) |
| PD | unknown_2017 | not_relevant | 0 | 0 | The provided text is only a conference tag ("EANM'17") and contains no scientific content, data, or PD parameters. |
| popPK | van_2017 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| PD | van_2017 | not_relevant | 0 | 0 | The paper analyzes the pharmacokinetics and pharmacodynamics of remoxipride, not dopamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdopamine%5D&amp;body=Drug%3A%20dopamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dopamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 04:36 UTC</sub>
