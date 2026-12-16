<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Palm oil&quot;}]"></div>

# Palm oil

- **generic name:** Palm oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14377](https://go.drugbank.com/drugs/DB14377) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Palm_oil">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Anderson_2025_reference](drugs/drug_palm_oil/PalmOil_Anderson2025_reference.md) | — | 1-compartment (no model) | 0 | Anderson BJ et al., Propofol: A Medication That Changed Ped…, Paediatric anaesthesia (2025) | [10.1111/pan.70001](https://doi.org/10.1111/pan.70001) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Urasaki_2020_PI3K_Akt_mTOR_signaling_pathway_activity](drugs/drug_palm_oil/pd_Urasaki_2020_PI3K_Akt_mTOR_signaling_pathway_activity.md) | PI3K/Akt/mTOR signaling pathway activity ← CBD oil V1 · direct Emax (saturable) effect | — | Urasaki Y et al., Potency Assessment of CBD Oils by Their…, Nutrients (2020) | [10.3390/nu12020357](https://doi.org/10.3390/nu12020357) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sousa_2023_EC50](drugs/drug_palm_oil/pd_Sousa_2023_EC50.md) | EC 50 biomarker turnover ← oilseed cake extracts | — | Sousa D et al., Evaluation of biotechnological processi…, Biotechnology letters (2023) | [10.1007/s10529-023-03417-4](https://doi.org/10.1007/s10529-023-03417-4) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sousa_2023_MIC](drugs/drug_palm_oil/pd_Sousa_2023_MIC.md) | minimal inhibitory concentration (MIC) biomarker turnover ← oilseed cake extracts | — | Sousa D et al., Evaluation of biotechnological processi…, Biotechnology letters (2023) | [10.1007/s10529-023-03417-4](https://doi.org/10.1007/s10529-023-03417-4) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wang_2022_2_Inhibition_rate_of_Fof_1_mycelial_growth](drugs/drug_palm_oil/pd_Wang_2022_2_Inhibition_rate_of_Fof_1_mycelial_growth.md) | Inhibition rate of Fof-1 mycelial growth biomarker turnover ← L. cubeba essential oil | — | Wang X et al., Antimicrobial activity of essential oil…, Forestry research (2022) | [10.48130/FR-2022-0002](https://doi.org/10.48130/FR-2022-0002) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2A6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | formation | [Boronat_2019](drugs/drug_palm_oil/pgx_Boronat_2019_CYP2A6_Q100.md) | Boronat A et al., Cardiovascular benefits of tyrosol and…, Free radical biology & medi… (2019) | [10.1016/j.freeradbiomed.2019.08.032](https://doi.org/10.1016/j.freeradbiomed.2019.08.032) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | formation | [Boronat_2019](drugs/drug_palm_oil/pgx_Boronat_2019_CYP2D6_Q100.md) | Boronat A et al., Cardiovascular benefits of tyrosol and…, Free radical biology & medi… (2019) | [10.1016/j.freeradbiomed.2019.08.032](https://doi.org/10.1016/j.freeradbiomed.2019.08.032) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=palm_oil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` formation | PGx paper |
| metabolism | liver | `CYP2A6` formation, `CYP2D6` formation | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 15:01 | 1:18:24 | 0/1/0 | 1/3/0 | 0/0/2 | 2,588,012/72,289 | einfracz / qwen3.8-27b | 82 | 19/63 | 82/0 | 0 |

## Coverage

- **PubMed hits:** 7330 matched, 416 returned
- **screened:** 62  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_50 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahmed_2016.pdf` | Ahmed MA et al., A model-based approach to assess the ex…, British journal of clinical… (2016) | pd | 5 | [10.1111/bcp.12897](https://doi.org/10.1111/bcp.12897) | [26836218](https://www.ncbi.nlm.nih.gov/pubmed/26836218) | metadata signals extractable PD data (exposure-response) |
| `Basu_2016.pdf` | Basu C et al., A hierarchical Bayesian approach for co…, Journal of biopharmaceutica… (2016) | pd | 5 | [10.1080/10543406.2016.1226326](https://doi.org/10.1080/10543406.2016.1226326) | [27547896](https://www.ncbi.nlm.nih.gov/pubmed/27547896) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Cha_2012.pdf` | Cha ES et al., Paraquat application and respiratory he…, Occupational and environmen… (2012) | pd | 5 | [10.1136/oemed-2011-100244](https://doi.org/10.1136/oemed-2011-100244) | [22213838](https://www.ncbi.nlm.nih.gov/pubmed/22213838) | metadata signals extractable PD data (exposure-response) |
| `Dement_1991.pdf` | Dement JM, Carcinogenicity of chrysotile asbestos:…, Cell biology and toxicology (1991) | pd | 5 | [10.1007/BF00121330](https://doi.org/10.1007/BF00121330) | [1647260](https://www.ncbi.nlm.nih.gov/pubmed/1647260) | metadata signals extractable PD data (exposure-response) |
| `Johnston_2017.pdf` | Johnston CU et al., Embryonic exposure to model naphthenic…, Chemosphere (2017) | pd | 5 | [10.1016/j.chemosphere.2016.11.156](https://doi.org/10.1016/j.chemosphere.2016.11.156) | [27932040](https://www.ncbi.nlm.nih.gov/pubmed/27932040) | metadata signals extractable PD data (EC50) |
| `Panek_1985.pdf` | Panek RL et al., Modification of sympathetic neuronal fu…, The Journal of pharmacology… (1985) | pd | 5 |  | [4009483](https://www.ncbi.nlm.nih.gov/pubmed/4009483) | metadata signals extractable PD data (EC50) |
| `Slager_2009.pdf` | Slager RE et al., Rhinitis associated with pesticide expo…, Occupational and environmen… (2009) | pd | 5 | [10.1136/oem.2008.041798](https://doi.org/10.1136/oem.2008.041798) | [19289390](https://www.ncbi.nlm.nih.gov/pubmed/19289390) | metadata signals extractable PD data (exposure-response) |
| `Stenzel_2022.pdf` | Stenzel MR et al., Exposure Group Development in Support o…, Annals of work exposures an… (2022) | pd | 5 | [10.1093/annweh/wxab093](https://doi.org/10.1093/annweh/wxab093) | [35390128](https://www.ncbi.nlm.nih.gov/pubmed/35390128) | metadata signals extractable PD data (exposure-response) |
| `Tiselius_2017.pdf` | Tiselius P et al., Toxicity of treated bilge water: The ne…, Marine pollution bulletin (2017) | pd | 5 | [10.1016/j.marpolbul.2016.11.010](https://doi.org/10.1016/j.marpolbul.2016.11.010) | [27855954](https://www.ncbi.nlm.nih.gov/pubmed/27855954) | metadata signals extractable PD data (EC50) |
| `Turcotte_2011.pdf` | Turcotte D et al., Measuring the toxicity of alkyl-phenant…, Environmental toxicology an… (2011) | pd | 5 | [10.1002/etc.404](https://doi.org/10.1002/etc.404) | [21072839](https://www.ncbi.nlm.nih.gov/pubmed/21072839) | metadata signals extractable PD data (EC50) |
| `Zhou_2019.pdf` | Zhou GJ et al., Accidental Spill of Palm Stearin Poses…, Environmental science & tec… (2019) | pd | 5 | [10.1021/acs.est.9b04636](https://doi.org/10.1021/acs.est.9b04636) | [31556997](https://www.ncbi.nlm.nih.gov/pubmed/31556997) | metadata signals extractable PD data (EC50) |
| `Amakran_2024.pdf` | Amakran A et al., Chemical Composition, Antifungal, Antio…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202300563](https://doi.org/10.1002/cbdv.202300563) | [38880770](https://www.ncbi.nlm.nih.gov/pubmed/38880770) | metadata signals extractable PD data (IC50) |
| `Araujo_2022.pdf` | Araujo CA et al., Chemical composition of essential oils…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2020.1774761](https://doi.org/10.1080/14786419.2020.1774761) | [32496135](https://www.ncbi.nlm.nih.gov/pubmed/32496135) | metadata signals extractable PD data (EC50) |
| `Boskabady_2000.pdf` | Boskabady MH et al., Inhibitory effect of Carum copticum on…, Journal of ethnopharmacology (2000) | pd | 4 | [10.1016/s0378-8741(99)00116-6](https://doi.org/10.1016/s0378-8741(99)00116-6) | [10722203](https://www.ncbi.nlm.nih.gov/pubmed/10722203) | metadata signals extractable PD data (EC50) |
| `Brosnan_2007.pdf` | Brosnan RJ et al., Ammonia has anesthetic properties, Anesthesia and analgesia (2007) | pd | 4 | [10.1213/01.ane.0000264072.97705.0f](https://doi.org/10.1213/01.ane.0000264072.97705.0f) | [17513636](https://www.ncbi.nlm.nih.gov/pubmed/17513636) | metadata signals extractable PD data (EC50) |
| `Caboni_2013.pdf` | Caboni P et al., Nematicidal activity of mint aqueous ex…, Journal of agricultural and… (2013) | pd | 4 | [10.1021/jf403684h](https://doi.org/10.1021/jf403684h) | [24050256](https://www.ncbi.nlm.nih.gov/pubmed/24050256) | metadata signals extractable PD data (EC50) |
| `Caboni_2015.pdf` | Caboni P et al., Nematicidal activity of furanocoumarins…, Pest management science (2015) | pd | 4 | [10.1002/ps.3890](https://doi.org/10.1002/ps.3890) | [25157855](https://www.ncbi.nlm.nih.gov/pubmed/25157855) | metadata signals extractable PD data (EC50) |
| `Campisi_2016.pdf` | Campisi T et al., Chemical and ecotoxicological propertie…, Ecotoxicology and environme… (2016) | pd | 4 | [10.1016/j.ecoenv.2016.05.027](https://doi.org/10.1016/j.ecoenv.2016.05.027) | [27285282](https://www.ncbi.nlm.nih.gov/pubmed/27285282) | metadata signals extractable PD data (EC50) |
| `Chin_1990.pdf` | Chin JP et al., Effect of long-term administration of t…, Clinical and experimental p… (1990) | pd | 4 | [10.1111/j.1440-1681.1990.tb01271.x](https://doi.org/10.1111/j.1440-1681.1990.tb01271.x) | [2176938](https://www.ncbi.nlm.nih.gov/pubmed/2176938) | metadata signals extractable PD data (EC50) |
| `Cui_2023.pdf` | Cui K et al., Antifungal activity of Ligusticum chuan…, Pest management science (2023) | pd | 4 | [10.1002/ps.7751](https://doi.org/10.1002/ps.7751) | [37656744](https://www.ncbi.nlm.nih.gov/pubmed/37656744) | metadata signals extractable PD data (EC50) |
| `DellAgli_2006.pdf` | Dell'Agli M et al., Minor components of olive oil modulate…, Journal of agricultural and… (2006) | pd | 4 | [10.1021/jf0529161](https://doi.org/10.1021/jf0529161) | [16637682](https://www.ncbi.nlm.nih.gov/pubmed/16637682) | metadata signals extractable PD data (IC50) |
| `Ding_2023.pdf` | Ding Y et al., A pH-Responsive Essential Oil Delivery…, Journal of agricultural and… (2023) | pd | 4 | [10.1021/acs.jafc.3c04299](https://doi.org/10.1021/acs.jafc.3c04299) | [37966131](https://www.ncbi.nlm.nih.gov/pubmed/37966131) | metadata signals extractable PD data (EC50) |
| `El-Dib_2001.pdf` | El-Dib MA et al., Fuel oil effect on the population growt…, International journal of en… (2001) | pd | 4 | [10.1080/09603120020047582](https://doi.org/10.1080/09603120020047582) | [11382351](https://www.ncbi.nlm.nih.gov/pubmed/11382351) | metadata signals extractable PD data (EC50) |
| `Galo_1975.pdf` | Galo MG et al., Kinetic changes of the erythrocyte (Mg2…, The Journal of biological c… (1975) | pd | 4 |  | [125751](https://www.ncbi.nlm.nih.gov/pubmed/125751) | metadata signals extractable PD data (sigmoid) |
| `García_1995.pdf` | García E et al., Resistance to atracurium in rats with e…, Acta anaesthesiologica Scan… (1995) | pd | 4 | [10.1111/j.1399-6576.1995.tb04221.x](https://doi.org/10.1111/j.1399-6576.1995.tb04221.x) | [8607301](https://www.ncbi.nlm.nih.gov/pubmed/8607301) | metadata signals extractable PD data (sigmoid) |
| `Guo_2014.pdf` | Guo J et al., Comparison of subarachnoid anesthetic e…, International journal of cl… (2014) | pd | 4 |  | [25674241](https://www.ncbi.nlm.nih.gov/pubmed/25674241) | metadata signals extractable PD data (EC50) |
| `Kang_2016.pdf` | Kang HJ et al., Physico-chemical properties and toxicit…, Journal of hazardous materi… (2016) | pd | 4 | [10.1016/j.jhazmat.2016.03.051](https://doi.org/10.1016/j.jhazmat.2016.03.051) | [27037474](https://www.ncbi.nlm.nih.gov/pubmed/27037474) | metadata signals extractable PD data (EC50) |
| `Kim_2015.pdf` | Kim DY et al., Chrysanthemum boreale Makino essential…, Natural product research (2015) | pd | 4 | [10.1080/14786419.2014.952231](https://doi.org/10.1080/14786419.2014.952231) | [25167931](https://www.ncbi.nlm.nih.gov/pubmed/25167931) | metadata signals extractable PD data (EC50) |
| `MacLeod_1994.pdf` | MacLeod DC et al., Effect of dietary polyunsaturated fatty…, Journal of cardiovascular p… (1994) | pd | 4 | [10.1097/00005344-199401000-00012](https://doi.org/10.1097/00005344-199401000-00012) | [7511742](https://www.ncbi.nlm.nih.gov/pubmed/7511742) | metadata signals extractable PD data (EC50) |
| `Menezes_2019.pdf` | Menezes PMN et al., Spasmolytic and antidiarrheal activitie…, Natural product research (2019) | pd | 4 | [10.1080/14786419.2018.1457665](https://doi.org/10.1080/14786419.2018.1457665) | [29614872](https://www.ncbi.nlm.nih.gov/pubmed/29614872) | metadata signals extractable PD data (EC50) |
| `Meng_2016.pdf` | Meng H et al., Evaluation of DEET and eight essential…, Experimental & applied acar… (2016) | pd | 4 | [10.1007/s10493-015-9994-0](https://doi.org/10.1007/s10493-015-9994-0) | [26590930](https://www.ncbi.nlm.nih.gov/pubmed/26590930) | metadata signals extractable PD data (EC50) |
| `Mesquita-Sousa_2023.pdf` | Mesquita-Sousa D et al., Evaluation of a combination of Citrus a…, Veterinary parasitology (2023) | pd | 4 | [10.1016/j.vetpar.2023.109929](https://doi.org/10.1016/j.vetpar.2023.109929) | [37080069](https://www.ncbi.nlm.nih.gov/pubmed/37080069) | metadata signals extractable PD data (EC50) |
| `Mirahmadi_2024.pdf` | Mirahmadi SF et al., Inhibitory Effects of Endemic Thyme's T…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202302115](https://doi.org/10.1002/cbdv.202302115) | [38415904](https://www.ncbi.nlm.nih.gov/pubmed/38415904) | metadata signals extractable PD data (IC50) |
| `Neves_2020.pdf` | Neves M et al., Enhancing oxidative stability of sunflo…, Journal of food science (2020) | pd | 4 | [10.1111/1750-3841.15378](https://doi.org/10.1111/1750-3841.15378) | [32820553](https://www.ncbi.nlm.nih.gov/pubmed/32820553) | metadata signals extractable PD data (EC50) |
| `Pérez-Rosés_2016.pdf` | Pérez-Rosés R et al., Biological and Nonbiological Antioxidan…, Journal of agricultural and… (2016) | pd | 4 | [10.1021/acs.jafc.6b00986](https://doi.org/10.1021/acs.jafc.6b00986) | [27214068](https://www.ncbi.nlm.nih.gov/pubmed/27214068) | metadata signals extractable PD data (IC50) |
| `Rundle_2018.pdf` | Rundle KI et al., Oil Sands Derived Naphthenic Acids Are…, Environmental science & tec… (2018) | pd | 4 | [10.1021/acs.est.8b02638](https://doi.org/10.1021/acs.est.8b02638) | [30102860](https://www.ncbi.nlm.nih.gov/pubmed/30102860) | metadata signals extractable PD data (EC50) |
| `Salah_2002.pdf` | Salah AM et al., Inhibition of intestinal motility by me…, Phytotherapy research : PTR (2002) | pd | 4 | [10.1002/ptr.846](https://doi.org/10.1002/ptr.846) | [12164279](https://www.ncbi.nlm.nih.gov/pubmed/12164279) | metadata signals extractable PD data (IC50) |
| `Sherry_1984.pdf` | Sherry JP, The impact of oil and oil-dispersant mi…, The Science of the total en… (1984) | pd | 4 | [10.1016/0048-9697(84)90060-3](https://doi.org/10.1016/0048-9697(84)90060-3) | [6719105](https://www.ncbi.nlm.nih.gov/pubmed/6719105) | metadata signals extractable PD data (EC50) |
| `Sivakumar_2021.pdf` | Sivakumar L et al., Root essential oil of Chrysopogon zizan…, Zeitschrift fur Naturforsch… (2021) | pd | 4 | [10.1515/znc-2020-0143](https://doi.org/10.1515/znc-2020-0143) | [33048838](https://www.ncbi.nlm.nih.gov/pubmed/33048838) | metadata signals extractable PD data (Emax) |
| `Soltana_2016.pdf` | Soltana H et al., Characterization of fig achenes' oil of…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2015.10.053](https://doi.org/10.1016/j.foodchem.2015.10.053) | [26593597](https://www.ncbi.nlm.nih.gov/pubmed/26593597) | metadata signals extractable PD data (IC50) |
| `Su_2023.pdf` | Su Y et al., Pickering emulsion-enhanced Vibrio fisc…, Chemosphere (2023) | pd | 4 | [10.1016/j.chemosphere.2022.137470](https://doi.org/10.1016/j.chemosphere.2022.137470) | [36493886](https://www.ncbi.nlm.nih.gov/pubmed/36493886) | metadata signals extractable PD data (EC50) |
| `Swigert_2015.pdf` | Swigert JP et al., Aquatic hazard assessment of a commerci…, Chemosphere (2015) | pd | 4 | [10.1016/j.chemosphere.2014.10.052](https://doi.org/10.1016/j.chemosphere.2014.10.052) | [25434270](https://www.ncbi.nlm.nih.gov/pubmed/25434270) | metadata signals extractable PD data (EC50) |
| `Takano_1990.pdf` | Takano M et al., Selective modulation of the ATP-sensiti…, Naunyn-Schmiedeberg's archi… (1990) | pd | 4 | [10.1007/BF00169050](https://doi.org/10.1007/BF00169050) | [2151053](https://www.ncbi.nlm.nih.gov/pubmed/2151053) | metadata signals extractable PD data (EC50) |
| `Tomiyama_1995.pdf` | Tomiyama K et al., Wortmannin, a specific phosphatidylinos…, Biochemical and biophysical… (1995) | pd | 4 | [10.1006/bbrc.1995.1965](https://doi.org/10.1006/bbrc.1995.1965) | [7541986](https://www.ncbi.nlm.nih.gov/pubmed/7541986) | metadata signals extractable PD data (IC50) |
| `Wang_2022.pdf` | Wang X et al., Antimicrobial activity of essential oil…, Forestry research (2022) | pd | 4 | [10.48130/FR-2022-0002](https://doi.org/10.48130/FR-2022-0002) | [39525418](https://www.ncbi.nlm.nih.gov/pubmed/39525418) | metadata signals extractable PD data (EC50) |
| `Won_2006.pdf` | Won A et al., Hypothermia decreases ethanol MAC in ra…, Journal of anesthesia (2006) | pd | 4 | [10.1007/s00540-006-0412-y](https://doi.org/10.1007/s00540-006-0412-y) | [16897251](https://www.ncbi.nlm.nih.gov/pubmed/16897251) | metadata signals extractable PD data (EC50) |
| `Załuski_2015.pdf` | Załuski D et al., Variation in phytochemicals and bioacti…, Natural product research (2015) | pd | 4 | [10.1080/14786419.2014.1002091](https://doi.org/10.1080/14786419.2014.1002091) | [25605044](https://www.ncbi.nlm.nih.gov/pubmed/25605044) | metadata signals extractable PD data (EC50) |
| `Zhao_2026.pdf` | Zhao Z et al., Antifungal Activity and Biochemical Cha…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-10-25-2055-RE](https://doi.org/10.1094/PDIS-10-25-2055-RE) | [42458852](https://www.ncbi.nlm.nih.gov/pubmed/42458852) | metadata signals extractable PD data (EC50) |
| `Wiederkehr_2025.pdf` | Wiederkehr RS et al., A capillary-driven microfluidic device…, Biomedical microdevices (2025) | pgx | 5 | [10.1007/s10544-025-00745-2](https://doi.org/10.1007/s10544-025-00745-2) | [40140106](https://www.ncbi.nlm.nih.gov/pubmed/40140106) | metadata signals extractable PGX data (CyP2C19*2) |
| `Yeo_2025.pdf` | Yeo M et al., Deep phenotyping of patients with citri…, Molecular genetics and meta… (2025) | pgx | 5 | [10.1016/j.ymgme.2025.109215](https://doi.org/10.1016/j.ymgme.2025.109215) | [40780027](https://www.ncbi.nlm.nih.gov/pubmed/40780027) | metadata signals extractable PGX data (SLC25A13) |

<sub>queue written 2026-12-12 14:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abutaima_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of prednisolone in the presence of black seed oil, not the pharmacokinetics of palm oil. |
| popPK | Ackermann_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 5-aminolaevulinic acid (ALA), not palm_oil. |
| popPK | Agarwal_2001 | irrelevant | 0 | 0 | The paper studies the biological activity of ginger compounds and does not contain pharmacokinetic data for palm oil. |
| PGx | Agarwal_2024 | not_relevant | 0 | 0 | The study reports pharmacokinetic improvements due to formulation changes (phospholipid complex and piperine) and is unrelated to palm oil. |
| popPK | Aguila_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ent-polyalthic acid and dihydro-ent-agathic acid from Copaifera duckei oleoresin, not for palm oil. |
| popPK | Ahmed_2016 | irrelevant | 0 | 0 | The paper studies Lorenzo's oil (oleic and erucic acid mix), not palm oil, and focuses on C26:0 levels rather than palm oil PK parameters. |
| popPK | Ahn_2022 | irrelevant | 0 | 0 | The paper describes a microfluidic platform for studying microbial cross-communication and contains no pharmacokinetic data for palm oil. |
| PGx | Ali_2025 | not_relevant | 0 | 0 | The paper describes the synthesis of lipid nanoparticles for drug delivery and evaluates their in vitro antioxidant and enzyme inhibition properties, but it does not investigate the effect of any gene variant or genotype on the pharmacokinetics or pharmacodynamics of palm oil (or L-arginine). |
| popPK | Alves-Soares_2022 | irrelevant | 0 | 0 | The paper describes the anti-inflammatory mechanism of action of Hyptis crenata essential oil in mice, not the pharmacokinetics of palm oil. |
| popPK | Amakran_2024 | irrelevant | 0 | 0 | The paper studies the chemical composition and activities of Thymus capitatus essential oil, not the pharmacokinetics of palm_oil. |
| popPK | Amalfitano_2026 | irrelevant | 0 | 0 | The study measures the minimum alveolar concentration (MAC) of sevoflurane in rabbits treated with cannabidiol, not the pharmacokinetic disposition parameters of palm_oil. |
| popPK | Anderson_2025 | irrelevant | 0 | 0 | The paper is a review of propofol pharmacokinetics and contains no data or parameters for the subject drug palm_oil. |
| popPK | Araujo_2022 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Argaw_2019 | irrelevant | 0 | 0 | The paper is a developmental study on fish oil supplementation in children and does not contain any pharmacokinetic data or parameters for palm oil. |
| popPK | Arslan_2021 | irrelevant | 0 | 0 | The paper investigates the cytotoxic and apoptotic effects of Salvia syriaca essential oil on cancer cells, not the pharmacokinetics of palm oil. |
| PGx | Asgarshamsi_2023 | not_relevant | 0 | 0 | The study focuses on the theoretical metabolism of oleocanthal (olive oil component), not palm oil, and reports no pharmacogenomic effects. |
| popPK | Azmanis_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of posaconazole, not palm_oil. |
| popPK | Bagherifar_2019 | irrelevant | 0 | 0 | The study analyzes the essential oil composition and antioxidant activity of Ferulago angulata, not the pharmacokinetics of the drug palm_oil. |
| popPK | Bai_2023 | irrelevant | 0 | 0 | The paper studies the allelopathic effects of garlic essential oil on plants and contains no pharmacokinetic data for palm oil. |
| popPK | Balakumar_2013 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of rosuvastatin calcium, not palm oil. |
| popPK | Baldin_2018 | irrelevant | 0 | 0 | The study measures rumen microbial biohydrogenation kinetics in cows, not the systemic pharmacokinetics of palm oil as a drug. |
| popPK | Barrett_2003 | irrelevant | 0 | 0 | The paper is a review of lipoprotein metabolism in the metabolic syndrome and does not study palm_oil as a drug. |
| popPK | Barthelmebs_1993 | irrelevant | 0 | 0 | The study investigates the vascular effects of cyclosporin A in rats and does not contain pharmacokinetic data for palm_oil. |
| popPK | Bastos_2010 | irrelevant | 0 | 0 | The paper investigates the cardiovascular effects of citronellol in rats, not the pharmacokinetics of palm oil. |
| popPK | Basu_2016 | irrelevant | 0 | 0 | no_text gate: only 180 chars of text extracted (&lt; 400) |
| popPK | Bates_1975 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of griseofulvin, not palm oil. |
| PGx | Baud_2007 | not_relevant | 0 | 0 | The paper describes the role of pyruvate kinases in Arabidopsis fatty acid biosynthesis and is unrelated to the pharmacokinetics or pharmacodynamics of palm oil. |
| popPK | Belury_2021 | irrelevant | 0 | 0 | The paper investigates the association between omega-3 fatty acid status and muscle mass/metabolism in breast cancer patients, and does not report pharmacokinetic parameters (CL, V, etc.) for palm oil. |
| popPK | Berntssen_2020 | irrelevant | 0 | 0 | The paper concerns the pesticide pirimiphos-methyl in salmon, not the drug palm oil. |
| popPK | Bertschinger_2004 | irrelevant | 0 | 0 | The paper describes an in-vitro directed evolution method and does not contain any pharmacokinetic data for palm oil or any other drug. |
| popPK | Borges_2022 | irrelevant | 0 | 0 | The paper describes an in vitro pharmacological study on vasorelaxant effects, containing no pharmacokinetic data for palm oil. |
| popPK | Boskabady_2000 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Bouhouch_2014 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics/efficacy of iodine supplementation, not palm oil. |
| popPK | Boulais_2018 | irrelevant | 0 | 0 | This study investigates the sublethal toxicological effects of oil-contaminated sediment on Eastern oysters, not the pharmacokinetics of palm oil. |
| popPK | Bourbonnais_2014 | irrelevant | 0 | 0 | The study is an ecological investigation of grizzly bear body condition and habitat use, containing no pharmacokinetic data or parameters for palm oil. |
| popPK | Bradford_2017 | irrelevant | 0 | 0 | The paper is a microbiological study on carbon sources in oil sands reclamation and contains no pharmacokinetic data for the drug palm_oil. |
| popPK | Braga_2026 | irrelevant | 0 | 0 | The paper investigates the anthelmintic activity of Ocimum micranthum essential oil against a parasite, and contains no pharmacokinetic data or parameters for palm oil. |
| PGx | Bray_2001 | not_relevant | 0 | 0 | The paper studies retinol's effect on acetaminophen hepatotoxicity in mice, not the pharmacokinetics/pharmacodynamics of palm oil and does not report a pharmacogenomic effect. |
| PGx | Bray_2001_2 | not_relevant | 0 | 0 | The paper investigates the effect of retinol on paracetamol metabolism and toxicity, not the pharmacogenomics of palm oil. |
| popPK | Brosnan_2007 | irrelevant | 0 | 0 | The paper studies the anesthetic properties of ammonia, not the pharmacokinetics of palm_oil. |
| popPK | Brstilo_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), not palm oil. |
| popPK | Brynildsen_2016 | irrelevant | 0 | 0 | The study investigates nicotine dependence in rats and does not involve the drug palm oil or its pharmacokinetics. |
| popPK | Bråtveit_2009 | irrelevant | 0 | 0 | This study concerns occupational hygiene modeling of air concentrations of oil mist/vapor in offshore drilling workplaces, not pharmacokinetic parameters of palm oil. |
| PGx | Buijs_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetic interaction between CBD-oil and tamoxifen but does not report on gene variant-specific (pharmacogenomic) effects on PK/PD parameters. |
| popPK | Burstyn_2008 | irrelevant | 0 | 0 | The paper concerns sulfur dioxide air quality modeling, not the pharmacokinetics of palm oil. |
| PGx | Buttet_2016 | not_relevant | 0 | 0 | The paper investigates metabolic physiology in mice and the mechanism of CD36 regulation by insulin, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of palm oil. |
| popPK | Caboni_2013 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Caboni_2015 | irrelevant | 0 | 0 | The study reports the nematicidal activity of parsley compounds against nematodes and contains no pharmacokinetic data for palm oil. |
| popPK | Cagno_2017 | irrelevant | 0 | 0 | The paper investigates the in vitro antiviral activity of Salvia desoleana essential oil, not the pharmacokinetics of palm oil. |
| popPK | Calcatierra_2015 | irrelevant | 0 | 0 | The paper focuses on the in vitro pharmacological activity (antioxidant, antiproliferative) of synthesized thio- and selenosemicarbazones, with no pharmacokinetic data or mention of palm oil. |
| popPK | Camargo_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for linalool, not palm oil. |
| popPK | Campisi_2016 | irrelevant | 0 | 0 | The paper studies ecotoxicity and chemical properties of bio-oils, not the pharmacokinetics of palm oil in a biological system. |
| popPK | Cantele_2020 | irrelevant | 0 | 0 | The study investigates the antioxidant effects of hemp extract on lipid oxidation in linseed oil, containing no pharmacokinetic parameters or data for palm oil. |
| popPK | Carls_2015 | irrelevant | 0 | 0 | The paper describes environmental weathering and bioavailability of oil components in mussels, not the pharmacokinetics of palm oil in a biological subject. |
| PGx | Castro_2023 | not_relevant | 1 | 1 | The paper discusses the effect of medium-chain fatty acids (not palm oil) on Alzheimer's disease and mentions APOE genotype interactions, but does not report a pharmacogenomic effect on a PK or PD parameter of palm oil. |
| PGx | Chaikam_2019 | not_relevant | 0 | 0 | The paper discusses agricultural techniques for maize line development and contains no data on pharmacogenomic effects or PK/PD parameters of palm oil. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper discusses multipotent stem cells in guinea pig sclera and has no relation to pharmacogenomics, pharmacokinetics, or palm oil. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper describes a bioremediation model for petroleum hydrocarbons in soil, not the pharmacokinetics of palm oil. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper studies the fabrication and stability of emulsions containing camellia seed oil and curcumin, not the pharmacokinetics of palm oil. |
| popPK | Chin_1990 | irrelevant | 0 | 0 | The study examines testosterone oenanthate in rats and does not involve palm_oil or its pharmacokinetics. |
| PGx | Christensen_2024 | not_relevant | 0 | 0 | The paper studies the effect of a gene variant on the pharmacodynamics of folic acid/methyltetrahydrofolate in mice, not on the pharmacokinetics or pharmacodynamics of palm oil. |
| PGx | Claassen_1995 | not_relevant | 0 | 0 | The paper investigates the dietary effect of fatty acids on bone markers in rats, unrelated to palm oil pharmacogenomics. |
| popPK | Clementino-Neto_2016 | irrelevant | 0 | 0 | The paper investigates the pharmacological effects of a plant extract (Solanum paniculatum) and contains no data regarding the pharmacokinetics of palm oil. |
| PGx | Cole_2010 | not_relevant | 0 | 0 | The paper discusses DHA's potential role in dementia prevention and mentions apolipoprotein E genotype specificity, but it does not report a pharmacogenomic effect on a PK/PD parameter of palm oil. |
| popPK | Croteau_1982 | irrelevant | 0 | 0 | The paper studies the intercellular compartmentation of enzyme metabolism in peppermint plants, not the pharmacokinetics of the drug palm_oil in humans or animals. |
| popPK | Cruz-Hurtado_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinclozolin and its metabolites in rats, not palm oil. |
| PGx | Cui_2021 | not_relevant | 0 | 0 | The paper concerns sesame seed coat color genetics and is unrelated to pharmacogenomics of palm oil. |
| popPK | Cui_2023 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Córdova-Espíritu_2026 | irrelevant | 0 | 0 | The paper focuses on the formulation and in vitro characterization of acetogenins (from soursop) in SNEDDS, not the pharmacokinetics of palm oil. |
| PGx | Dagnelie_1994 | not_relevant | 0 | 0 | The paper studies the effect of fish oil on cancer cachexia, not a pharmacogenomic effect on palm oil. |
| popPK | Dai_2016 | irrelevant | 0 | 0 | The paper is a study on environmental epidemiology (particulate matter) and does not contain pharmacokinetic data for palm oil. |
| popPK | Davidson_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ropivacaine in pigs, which is a different drug from the subject drug palm_oil. |
| popPK | De_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paclitaxel (and its metabolites), not palm oil. |
| popPK | Delesderrier_2026 | irrelevant | 0 | 0 | The study evaluates the anti-hemolytic effects of fish oil and vitamin D supplementation and reports changes in hemolysis markers and fatty acid composition, but does not report pharmacokinetic parameters (CL, V, t1/2, etc.) for palm oil. |
| popPK | Della_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), not palm oil. |
| PGx | Desrosiers_2018 | not_relevant | 0 | 0 | The paper focuses on artemisinin pharmacokinetics and does not mention palm oil, gene variants, or pharmacogenomic effects. |
| popPK | Devappa_2012 | irrelevant | 0 | 0 | The study focuses on the toxicity of Jatropha oil phorbol esters in aquatic species and microorganisms, not the pharmacokinetics of palm oil. |
| popPK | Ding_2023 | irrelevant | 0 | 0 | The study focuses on the application of citral in a metal-organic framework for plant disease control and does not report pharmacokinetic parameters for palm oil. |
| popPK | Dobričić_2017 | irrelevant | 0 | 0 | The paper focuses on the biological activity, QSAR modeling, and molecular docking of soft glucocorticoids, with no mention of palm oil or pharmacokinetic parameters. |
| PGx | Dong_2025 | not_relevant | 0 | 0 | The paper discusses genetic regulation of oil metabolism in soybean plants, not pharmacogenomics or human drug response. |
| popPK | Dos_2018 | irrelevant | 0 | 0 | The study investigates the antiparasitic activity of essential oil from *Piper tuberculatum*, not the pharmacokinetics of palm oil. |
| popPK | Dos_2025 | irrelevant | 0 | 0 | The study focuses on the anticoagulant activity of Eucalyptus essential oils, not the pharmacokinetics of palm oil. |
| popPK | Du_2023 | irrelevant | 0 | 0 | The paper investigates antioxidant activity of dihydromyricetin derivatives in vitro and does not involve palm oil or pharmacokinetic parameters. |
| popPK | Dumandan_2022 | irrelevant | 0 | 0 | The paper is a phytochemical analysis of pili pulp oil focusing on antioxidant and antibacterial properties, containing no pharmacokinetic parameters or studies. |
| PGx | Duszka_2017 | not_relevant | 0 | 0 | The paper studies lipid metabolism in mice and does not involve palm oil or pharmacokinetic parameters of a drug. |
| popPK | Dyson_2022 | irrelevant | 0 | 0 | The paper is an ecological study on duck nest-site selection and does not involve pharmacokinetics or the drug palm_oil. |
| popPK | El-Dib_2001 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | El-Say_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of valsartan in rats, not palm oil, which is not the subject drug. |
| PGx | Eppard_1993 | not_relevant | 0 | 0 | The drug is recombinant bovine growth hormone, not palm oil. |
| PGx | Fallah_2025 | not_relevant | 0 | 0 | The paper studies the effect of EGCG on glioblastoma spheroids, not the pharmacokinetics or pharmacodynamics of palm oil, and contains no pharmacogenomic analysis. |
| popPK | Faria_2024 | irrelevant | 0 | 0 | The paper investigates the nematicidal activity and environmental fate of essential oil components (citral and geraniol), not the pharmacokinetics of palm oil. |
| popPK | Feng_2025 | irrelevant | 0 | 0 | The paper is a plant pathology study identifying a fungal pathogen (Botryosphaeria dothidea) in the tree Idesia polycarpa and testing fungicides; it contains no pharmacokinetic data for palm oil or any other drug. |
| popPK | Ferreira_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on soil mesofauna exposed to wastewater and glutaraldehyde, containing no pharmacokinetic data for palm oil. |
| popPK | Fortier_2023 | irrelevant | 0 | 0 | The paper describes an MR oximetry technique using a safflower oil phantom, not a pharmacokinetic study of palm oil. |
| popPK | Fraga_2020 | irrelevant | 0 | 0 | The paper describes the physical and catalytic properties of a lipase enzyme, not the pharmacokinetics of palm oil as a drug or substance. |
| popPK | Fukushima_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of soybean oil (SO-ILE), not palm oil, which is the required subject drug. |
| popPK | Gabbay_2012 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial of omega-3 fatty acids for Tourette's disorder and does not report pharmacokinetic parameters for palm oil. |
| PGx | Galinousky_2020 | not_relevant | 0 | 0 | The paper focuses on flax fiber quality and gene expression, not the pharmacokinetics or pharmacodynamics of palm oil. |
| popPK | Gallagher_2010 | irrelevant | 0 | 0 | The paper investigates the precision of a fat measurement device (QMR) using oil as a calibration phantom, not the pharmacokinetics of palm oil as a drug. |
| popPK | Gallo_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of carbon tetrachloride (CCl4), not palm oil, with corn oil serving only as a vehicle. |
| popPK | Galo_1975 | irrelevant | 0 | 0 | The paper investigates the kinetic effects of dietary fats (including corn oil and lard) on erythrocyte ATPase in rats, which is a mechanistic/enzymatic study and does not report pharmacokinetic parameters (CL, V, t1/2, etc.) for palm oil or any drug. |
| popPK | Gao_2015 | irrelevant | 0 | 0 | The study investigates antioxidant combinations (Vitamin C, green tea, grape seed) and does not mention or study the drug palm_oil. |
| popPK | García-Caballero_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GDNF (glial cell line derived neurotrophic factor) delivered from microspheres, not palm oil. |
| popPK | García_1995 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of atracurium in rats, not the pharmacokinetics of palm oil. |
| popPK | García_1995_2 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of the effect of Tagetes minuta essential oil on flunitrazepam binding, and does not report pharmacokinetic parameters for palm oil. |
| popPK | Gjesteland_2019 | irrelevant | 0 | 0 | The paper studies the evaporation of benzene from crude oil in seawater, which is an environmental chemistry study and not a pharmacokinetic study of palm oil. |
| popPK | Grandjean_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Pitavastatin, not palm_oil. |
| popPK | Green_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of retinol and beta-carotene, not palm oil. |
| popPK | Green_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of β-carotene and retinol, not palm oil. |
| popPK | Guedes-da-Silva_2016 | irrelevant | 0 | 0 | The paper investigates the anti-trypanosomal activity and toxicity of arylimidamides against *Trypanosoma cruzi* and does not contain pharmacokinetic data for palm oil. |
| popPK | Guo_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics (anesthetic potency) of volatile anesthetics in rats and does not report pharmacokinetic parameters for palm oil. |
| PGx | Gurjar_2018 | not_relevant | 0 | 0 | The paper studies the effect of pharmaceutical excipients on P-gp activity in cell lines, not pharmacogenomic effects of a gene variant on the PK/PD of palm oil. |
| popPK | Gutsche_1980 | irrelevant | 0 | 0 | The paper reports on renal physiology (aldosterone and epithelial leakiness in rat proximal tubules) using a two-compartment *physiological* model for ion influx, not pharmacokinetic parameters (CL, V, ka) for the drug palm_oil. |
| popPK | Handwerger_2005 | irrelevant | 0 | 0 | The paper studies the physical structure of nuclear organelles in Xenopus oocytes and does not involve the drug palm_oil or its pharmacokinetics. |
| popPK | Harris_2022 | irrelevant | 0 | 0 | The paper is a study on microparticle concentrations in seawater and does not involve palm oil pharmacokinetics. |
| PGx | Harrison_2024 | not_relevant | 0 | 0 | The paper investigates the effect of lipid emulsions (olive/soybean oil) on liver organoids and CYP3A4, but does not involve palm oil or report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PGx | Heintz_2020 | not_relevant | 0 | 0 | The study examines dietary-induced disease in mice and does not involve palm oil as a drug or substance of interest. |
| popPK | Hentati_2013 | irrelevant | 0 | 0 | The study assesses soil toxicity of petroleum hydrocarbons and crude oil, not the pharmacokinetics of palm oil. |
| PGx | Hilscher_1969 | not_relevant | 0 | 0 | The paper discusses the toxicity of fusel oil components on E. coli and does not involve palm oil or human pharmacogenomics. |
| popPK | Hira_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vancomycin, not palm_oil. |
| PGx | Hooker_2023 | not_relevant | 0 | 0 | The paper discusses environmental effects on soybean protein content and gene expression, not pharmacogenomics of palm_oil. |
| PGx | Hooker_2025 | not_relevant | 0 | 0 | The paper studies differential gene expression in soybean seeds due to environment; it is unrelated to pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Hu_2017 | irrelevant | 0 | 0 | The paper is a review of Patchouli Alcohol, which is a different chemical entity from palm oil, and no quantitative PK parameters for palm oil are provided. |
| popPK | Hua_2020 | irrelevant | 0 | 0 | The study investigates metabolic effects (glycemic control, lipids) of fish oil and exercise in diabetes patients, not the pharmacokinetic disposition of palm oil. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The paper is a study on the antifungal activity of plant essential oils against a fungal pathogen on mangoes and contains no pharmacokinetic data for palm oil. |
| popPK | Hudspith_2014 | irrelevant | 0 | 0 | The paper is about fire ecology and charcoal reflectance in peatlands, containing no pharmacokinetic data for palm oil or any other drug. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal preparations for vaginal disorders and does not mention palm oil or contain any pharmacokinetic data. |
| popPK | Incardona_2024 | irrelevant | 0 | 0 | The paper studies the cardiotoxicity of polycyclic aromatic compounds (PACs) in fish, not the pharmacokinetics of palm oil. |
| popPK | Jaacks_2018 | irrelevant | 0 | 0 | The paper is a dietary intervention study focusing on metabolic health outcomes and contains no pharmacokinetic data for palm oil or any other drug. |
| popPK | Jelsema_2019 | irrelevant | 0 | 0 | The paper concerns spatial statistical methods for oil spill data, not the pharmacokinetics of palm oil. |
| popPK | Jenkins_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for piperonyl butoxide (PBO), not palm oil, which is the specified subject drug. |
| popPK | Jeong_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate, not palm_oil, and does not provide any quantitative parameters for the target drug. |
| PGx | Jia_2024 | not_relevant | 0 | 0 | The paper investigates the genetic basis of cotton seed size in plants, not pharmacogenomics of human drug metabolism. |
| popPK | Jochum_2017 | irrelevant | 0 | 0 | The paper is an ecological study on stoichiometry and feeding rates in tropical litter invertebrates, unrelated to the pharmacokinetics of palm oil. |
| popPK | Johnston_2017 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Kalaba_2022 | irrelevant | 0 | 0 | The paper describes medical cannabis usage patterns and does not report pharmacokinetic parameters for palm oil. |
| popPK | Kang_2016 | irrelevant | 0 | 0 | The paper studies physico-chemical properties and toxicity of polycyclic aromatic hydrocarbons, not the pharmacokinetics of palm oil. |
| popPK | Karabagias_2024 | irrelevant | 0 | 0 | The paper describes the development of active food packaging films using carvacrol, not the pharmacokinetics of palm oil. |
| popPK | Keestra_2026 | irrelevant | 0 | 0 | The paper studies neurodevelopmental outcomes after hysterosalpingography using oil-based contrast and does not report pharmacokinetic parameters for palm oil. |
| popPK | Kelley_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vitamin A (retinol) in rats exposed to TCDD, not the pharmacokinetics of palm oil. |
| PGx | Khan_2017 | not_relevant | 0 | 0 | The paper studies lipid metabolism in salmon lice, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of palm oil as a drug. |
| popPK | Kheawfu_2022 | irrelevant | 0 | 0 | The study investigates clove oil (Syzygium aromaticum) in fish, not palm oil, and reports permeation flux rather than standard population pharmacokinetic parameters (CL, V, ka) for the subject drug. |
| popPK | Khumpirapang_2022 | irrelevant | 0 | 0 | The paper investigates the binding of Alpinia galanga oil to GABA receptors and does not study palm oil or provide pharmacokinetic parameters. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The paper investigates Chrysanthemum boreale essential oil, not palm oil, and focuses on cell proliferation rather than pharmacokinetics. |
| PGx | Kim_2018 | not_relevant | 2 | 5 | The study evaluates the pharmacodynamic effect of Ivacaftor (a CFTR modulator), not Palm Oil, and measures sweat gland function rather than standard PK/PD parameters for the query substance. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper investigates the physicochemical compatibility of dexamethasone palmitate and local anesthetics, not the pharmacokinetics of palm oil. |
| PGx | Kostrzewski_2017 | not_relevant | 0 | 0 | The paper describes an in vitro model of NAFLD and does not report any pharmacogenomic effects on the PK or PD parameters of palm oil. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a narrative review on phytochemicals for dementia and does not report any pharmacokinetic parameters for palm oil. |
| PGx | Krakowska_2015 | not_relevant | 0 | 0 | The paper analyzes diesel fuel fingerprints and is unrelated to pharmacogenomics or palm oil. |
| PGx | Krause_1985 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of gemfibrozil on lipid profiles in rats, but it does not report on the effects of palm oil or any pharmacogenomic interactions regarding palm oil. |
| popPK | Ksouda_2019 | irrelevant | 0 | 0 | The paper is a food science study on the antibacterial and antioxidant properties of essential oil in cheese, not a pharmacokinetic study of palm oil. |
| popPK | Kuhathasan_2022 | irrelevant | 0 | 0 | The study investigates the efficacy of cannabis for insomnia in mood disorders and does not report pharmacokinetic parameters for palm oil. |
| popPK | Kulkarni_2026 | irrelevant | 0 | 0 | The paper is a systematic review of Ayurvedic interventions for insomnia and does not contain pharmacokinetic data for palm oil. |
| PGx | Kutanzi_2020 | not_relevant | 0 | 0 | The paper studies the interaction between CBD and MSM in mice, not the pharmacogenomics of palm_oil. |
| popPK | Lai_1991 | irrelevant | 0 | 0 | The study investigates triglyceride secretion in rats fed various fats, using palm_oil as a comparator dietary component rather than a subject drug for pharmacokinetic modeling. |
| PGx | Lai_2022 | not_relevant | 0 | 0 | The paper discusses selenium yeast and fish oil combinations affecting cancer cells, but does not mention palm oil or any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Laupsa-Borge_2023 | irrelevant | 0 | 0 | The study investigates the metabolic effects of omega-3 and omega-6 fatty acid supplementation (fish/safflower oil) on lipoproteins and glucose homeostasis, not the pharmacokinetics of palm oil. |
| popPK | Law_1995 | irrelevant | 0 | 0 | The paper studies the toxicity of the oil dispersant Corexit 9527 on shrimp eggs, not the pharmacokinetics of palm oil. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | The study is a food science/formulation paper regarding the stabilization of omega-3 fatty acids in fish oil, not a pharmacokinetic study of palm oil. |
| popPK | Li_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for artemisinin derivatives (dihydroartemisinin, arteether, etc.) in rats, not for the target drug palm_oil. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The study reports acute toxicity (EC50) of surfactants in Daphnia magna, not pharmacokinetic parameters for palm oil. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of exenatide, not palm oil. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper describes the in vitro ovicidal activity of terpenes against Sarcoptes scabiei eggs and does not contain any pharmacokinetic data for palm oil. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on the antifungal properties of carvacrol in red grapes and does not investigate the pharmacokinetics of palm oil. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study investigates the antiviral and antioxidant properties of Myrtus communis L. essential oil, not the pharmacokinetics of palm oil. |
| popPK | Liau_2015 | irrelevant | 0 | 0 | The study investigates a lipid-based vaccine delivery system using soya bean oil as a component, not the pharmacokinetics of palm oil as a subject drug. |
| popPK | Lira_2011 | irrelevant | 0 | 0 | The paper reports ecotoxicology data for a marine nematode, not pharmacokinetic parameters for palm oil. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper is a biophysical study on RF ablation and thermal conductivity in agar phantoms, not a pharmacokinetic study of palm oil. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper reports chemical composition and in vitro biological activities (algicidal, antimicrobial, antioxidant) of essential oil from Taiwania flousiana, not pharmacokinetic parameters for palm oil. |
| PGx | Liu_2024 | not_relevant | 0 | 0 | The paper investigates environmental factors (CO2 and light) affecting rapeseed photosynthesis and yield, not the pharmacogenomics of palm oil metabolism or effects. |
| PGx | Liu_2024_2 | not_relevant | 0 | 0 | The paper reports a genetic mutation causing a metabolic disorder involving fatty acid accumulation, not the effect of a gene on the PK or PD of palm oil. |
| popPK | Long_2026 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory mechanism of action of zerumbone in a periodontitis model using molecular docking, simulations, and functional assays, rather than reporting pharmacokinetic disposition parameters (CL, V, etc.) for the drug palm_oil. |
| popPK | Lopez-Teros_2017 | irrelevant | 0 | 0 | The study investigates vitamin A and carotenoid kinetics, not the pharmacokinetics of palm oil. |
| popPK | Lopez-Teros_2020 | irrelevant | 0 | 0 | The study focuses on retinol and vitamin A kinetics, not palm_oil. |
| popPK | Lu_2017 | irrelevant | 0 | 0 | The paper describes the fabrication of polymer microcapsules and bacterial communication, containing no pharmacokinetic data or reference to palm oil. |
| popPK | Ma_2019 | irrelevant | 0 | 0 | The paper studies the pharmacology of tyramine receptors in diamondback moths and contains no pharmacokinetic data for palm oil. |
| popPK | MacLeod_1994 | irrelevant | 0 | 0 | The paper studies the effect of fish oil and plant seed oil on vascular tone in rats, not the pharmacokinetics of palm oil. |
| popPK | Macedo_2015 | irrelevant | 0 | 0 | The paper investigates the anthelmintic efficacy of *Cymbopogon citratus* (lemon grass) against parasites, not the pharmacokinetics of palm oil. |
| popPK | Maghsoodi_2025 | irrelevant | 0 | 0 | The study investigates the antifungal activity of Ferula gummosa essential oil against Botrytis fungi on strawberries, not the pharmacokinetics of palm oil. |
| PGx | Magige_2017 | not_relevant | 0 | 0 | The paper discusses the traditional and commercial uses of ostrich products in Tanzania and contains no information about palm oil or pharmacogenomics. |
| popPK | Manfra_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on dispersants and does not contain any pharmacokinetic data for palm oil. |
| popPK | Martišienė_2023 | irrelevant | 0 | 0 | The study investigates the smooth muscle relaxant effects of Elsholtzia ciliata essential oil, not the pharmacokinetics of palm oil. |
| popPK | Mattei_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study on diet quality scores and cardiometabolic risk factors, not a pharmacokinetic study of palm oil. |
| popPK | Maughan_1985 | irrelevant | 0 | 0 | The paper is a physiological study of ion concentrations in frog muscle and does not involve the drug palm_oil or its pharmacokinetics. |
| popPK | McClean_2012 | irrelevant | 0 | 0 | The paper investigates urinary biomarkers of polycyclic aromatic compound (PAC) exposure in workers and does not study the pharmacokinetics of palm oil. |
| popPK | McDonald_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study of cannabis use and misuse following legalization, containing no pharmacokinetic data for palm oil. |
| popPK | Menezes_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacological activity of Lippia thymoides essential oil, not the pharmacokinetics of palm oil. |
| popPK | Meng_2003 | irrelevant | 0 | 0 | The paper describes the preparation of polymer microcapsules for hemoglobin and does not involve palm_oil or its pharmacokinetics. |
| popPK | Meng_2016 | irrelevant | 0 | 0 | The paper reports on tick repellency of essential oils and DEET, not the pharmacokinetics of palm oil. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The paper describes the fabrication of microparticles and contains no pharmacokinetic data or parameters for palm oil. |
| popPK | Mesquita-Sousa_2023 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| popPK | Miah_2026 | irrelevant | 0 | 0 | The paper is a scoping review on the effect of dietary factors on blood pressure-lowering effects of antihypertensive drugs, containing no pharmacokinetic data for palm oil. |
| PGx | Miettinen_1994 | not_relevant | 0 | 0 | The study examines the effect of plant sterols (sitostanol) on cholesterol metabolism in different ApoE phenotypes; it does not involve the drug 'palm_oil'. |
| popPK | Migotto_2018 | irrelevant | 0 | 0 | The paper focuses on the delivery and cytotoxicity of C6 ceramide, not the pharmacokinetics of palm oil. |
| popPK | Minarikova_2015 | irrelevant | 0 | 0 | The paper is about magnetic resonance spectroscopic imaging (MRSI) of choline in breast cancer, not pharmacokinetics of palm oil. |
| popPK | Mirahmadi_2024 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Mischley_2026 | irrelevant | 0 | 0 | The paper is a longitudinal cohort study on Parkinson's disease symptom trajectories and does not report pharmacokinetic parameters for palm oil. |
| PGx | Mohan_1991 | not_relevant | 0 | 0 | The paper studies dietary oil effects in rats, not the pharmacokinetics or pharmacodynamics of palm oil, and does not involve pharmacogenomic analysis. |
| PGx | Mohyeldin_2016 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamics of a c-Met inhibitor and does not report a pharmacogenomic effect on the PK or PD of palm oil. |
| popPK | Moldovan_2017 | irrelevant | 0 | 0 | The paper describes the chemical composition and antioxidant activity of *Rudbeckia triloba* (a plant) and does not involve the drug palm oil or any pharmacokinetic studies. |
| PGx | Mondal_2023 | not_relevant | 0 | 0 | The paper studies lavender oil metabolism and CYP inhibition but does not involve palm oil or report any pharmacogenomic effects. |
| popPK | Morgan_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a fluorescent sterol analog (cholesta-5,7,9-trien-3 beta-ol), not palm oil. |
| popPK | Morris_2023 | irrelevant | 0 | 0 | The study is a retrospective review of medicinal cannabis (THC/CBD) for symptom management in adults and contains no pharmacokinetic parameters for palm oil. |
| popPK | Mosley_2023 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of THC and CBD in Tourette Syndrome and reports efficacy outcomes, not the pharmacokinetic parameters (CL, V, etc.) of the drug 'palm_oil'. |
| popPK | Moussallem_2026 | irrelevant | 0 | 0 | The study evaluates the efficacy of a propolis-based solution for wound healing in human dental sockets and does not report pharmacokinetic parameters for palm oil. |
| popPK | Murphy_2022 | irrelevant | 0 | 0 | The paper is a clinical trial investigating Mediterranean diet adherence and cardiometabolic markers, not a pharmacokinetic study of the drug palm_oil. |
| popPK | Mustafa_2021 | irrelevant | 0 | 0 | The paper describes the formulation and antifungal activity of hexaconazole nanomaterials for treating oil palm disease, containing no pharmacokinetic data or parameters. |
| PGx | Na_2016 | not_relevant | 0 | 0 | The study investigates a genetic variant affecting hepatic steatosis in response to a high-fat diet, not the pharmacokinetics or pharmacodynamics of palm oil. |
| PGx | Nachnani_2024 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving cannabinoids, not palm oil, and does not report pharmacogenomic effects. |
| popPK | Nalini_1995 | irrelevant | 0 | 0 | The study investigates the behavioral and neurochemical effects of Celastrus paniculatus oil in rats, not the pharmacokinetics of palm oil. |
| popPK | Neves_2020 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| popPK | Ni_2024 | irrelevant | 0 | 0 | The paper investigates the herbicidal activity of essential oils on weeds and contains no pharmacokinetic data or disposition parameters for palm oil. |
| popPK | Nicolaos_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefpodoxime proxetil, not palm oil. |
| popPK | Nielsen_2023 | irrelevant | 0 | 0 | The paper is a review of ecotoxicology and risk assessment for offshore produced water, not a pharmacokinetic study of palm oil. |
| PGx | Niture_2024 | not_relevant | 0 | 0 | The paper studies the toxicological effects of ethyltoluenes on liver cells and does not report pharmacogenomic effects on the PK/PD of palm oil. |
| popPK | Nordborg_2018 | irrelevant | 0 | 0 | The paper investigates the phototoxicity of petroleum hydrocarbons on coral larvae and does not contain any pharmacokinetic data or parameters for palm oil. |
| popPK | Norris_2024 | irrelevant | 0 | 0 | The paper investigates the repellency and toxicity of benzaldehydes in mosquitoes, not the pharmacokinetics of palm oil. |
| PGx | Nouri_2025 | not_relevant | 0 | 0 | The study investigates the role of fibrotic liver extracellular matrix in inducing a cancerous phenotype in hepatocellular carcinoma models and does not involve the drug palm_oil. |
| popPK | Novotny_1995 | irrelevant | 1 | 1 | The study investigates the pharmacokinetics of beta-carotene, not palm oil, so the target drug is not the subject. |
| popPK | Novotny_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vitamin K (phylloquinone) from kale, not palm oil. |
| popPK | Ntalli_2011 | irrelevant | 0 | 0 | The paper is about nematicidal activity of plant extracts against nematodes and contains no pharmacokinetic data for palm_oil. |
| popPK | OKeefe_2015 | irrelevant | 0 | 0 | The paper is a study on producing a recombinant anti-HIV protein (cyanovirin-N) in soya bean seeds and does not report pharmacokinetic parameters for palm oil. |
| popPK | Ohkawara_2010 | irrelevant | 0 | 0 | The study investigates the activation of TRPV1 channels by essential oils (including palmarosa, not palm oil) and is a mechanistic pharmacology study, not a pharmacokinetic disposition study. |
| PGx | Oi_1994 | not_relevant | 0 | 0 | The paper reports clinical outcomes for a cancer treatment using iodized oil as a vehicle and does not discuss palm oil pharmacokinetics or pharmacogenomics. |
| popPK | Olendzki_2011 | irrelevant | 0 | 0 | The paper investigates the effect of oils on serum lipids in rheumatoid arthritis patients and does not report pharmacokinetic parameters for palm oil. |
| popPK | Paiva_1984 | irrelevant | 0 | 0 | The study investigates the metabolism of 5-hydroxytryptamine (5-HT) in dog veins and does not involve the drug palm_oil. |
| popPK | Pan_2025 | irrelevant | 0 | 0 | The study is about crude oil contamination in marine snails (Sinonovacula constricta), not the drug palm_oil. |
| popPK | Panek_1985 | irrelevant | 0 | 0 | The study examines the physiological effects of dietary lipids (coconut/sunflower oil) on sympathetic neuronal function in rat tail arteries and does not report pharmacokinetic parameters for palm oil. |
| popPK | Parikh_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of omega-3 fatty acids (EPA and DHA) derived from fish oil, not the drug palm oil. |
| popPK | Parisis_2026 | irrelevant | 0 | 0 | The paper is about salivary gland physiology in mice and does not involve palm oil or pharmacokinetics. |
| PGx | Park_2023 | not_relevant | 0 | 0 | The paper discusses QTLs for soybean seed protein content and is unrelated to palm oil pharmacokinetics or pharmacodynamics. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The study focuses on the antimicrobial and antioxidant properties of basil essential oil, not the pharmacokinetics of palm oil. |
| popPK | Pauluhn_2008 | irrelevant | 0 | 0 | The paper studies the immunotoxicology of MDI in rats and does not report pharmacokinetic parameters for palm oil. |
| PGx | Perrone_2025 | not_relevant | 0 | 0 | The paper discusses the health benefits of the Mediterranean diet on gut microbiota and does not report pharmacogenomic effects on palm oil. |
| popPK | Pikula_2019 | irrelevant | 0 | 0 | The study is an aquatic toxicity bioassay of biodiesel (derived from waste cooking oil) on microalgae and does not report pharmacokinetic parameters for palm oil. |
| popPK | Pokimica_2026 | irrelevant | 0 | 0 | The study investigates the pharmacogenetics of fatty acid metabolism (FADS variants) in a nutritional trial and does not report pharmacokinetic parameters for palm oil. |
| popPK | Priyanka_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemical and antimicrobial properties of neem (Azadirachta indica) and does not report pharmacokinetic parameters for palm oil. |
| popPK | Prokofeva_2014 | irrelevant | 0 | 0 | The study investigates the cytotoxicity of disulphides (including garlic oil) on endothelial cells in vitro and does not report pharmacokinetic parameters for palm oil. |
| popPK | Qi_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Shuxiong tablet constituents (HSYA, FA, ginsenosides) in rats, not palm oil. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The paper focuses on AI-driven design of controlled-release systems for drugs like risperidone, semaglutide, and goserelin, and does not report pharmacokinetic parameters for palm oil. |
| popPK | Qnais_2012 | irrelevant | 0 | 0 | The paper reports the antidiarrheal pharmacological activity of a plant extract in rats, containing no pharmacokinetic parameters (e.g., CL, Vd) for palm_oil. |
| popPK | Quarfordt_1973 | irrelevant | 0 | 0 | The study focuses on the kinetics of cholesterol and bile acid turnover, not the pharmacokinetic parameters of palm oil. |
| popPK | Ravuri_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketoprofen in dogs, not for the subject drug palm_oil. |
| popPK | Reed_2014 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the therapeutic efficacy of borage and fish oils for rheumatoid arthritis, not a pharmacokinetic study of palm oil. |
| PGx | Ren_2025 | not_relevant | 0 | 0 | The paper studies the mechanism of lavender on sleep via the olfactory pathway in mice and does not report a pharmacogenomic effect on PK/PD parameters of palm oil. |
| PGx | Reymond_1988 | not_relevant | 0 | 0 | The paper does not study palm_oil; it focuses on the intestinal absorption of Ciclosporin in olive oil and MCT. |
| popPK | Roach_2012 | irrelevant | 0 | 0 | The paper investigates the isolation, stability, and bioactivity (toxicity/platelet aggregation) of Jatropha curcas phorbol esters, which is unrelated to the pharmacokinetics of palm oil. |
| popPK | Robert_2020 | irrelevant | 0 | 0 | The study investigates rapeseed lecithin and ALA bioavailability in rats, and contains no data on palm oil or its pharmacokinetics. |
| popPK | Rodallec_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paclitaxel (Ptx) and its polymer conjugate, not palm oil. |
| PGx | Rodolfi_2019 | not_relevant | 0 | 0 | The paper studies chemical profiles of hop plants based on growing area and does not involve palm oil or pharmacogenomics. |
| popPK | Rohatagi_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ipriflavone, not palm_oil. |
| popPK | Rosarior_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial and antioxidant properties of clove extract, not a pharmacokinetic study of palm oil. |
| popPK | Rundle_2018 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Ryan_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of polychlorinated dibenzofurans and biphenyls (PCDFs/PCBs), not palm oil. |
| popPK | Rémillard-Labrosse_2024 | irrelevant | 0 | 0 | The study investigates drug partitioning (pharmacodynamics/pharmacology of inhibitors like nocodazole) into culture oil in mouse oocytes, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug palm oil itself. |
| PGx | Safe_2016 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effects of an environmental toxin (TCDD) on hearing in mouse strains with different AhR alleles, not the pharmacokinetics or pharmacodynamics of the drug palm oil. |
| popPK | Salimon_2026 | irrelevant | 0 | 0 | The paper is a review of azo-dye adulteration in palm oil and focuses on toxicology and detection methods, not on the pharmacokinetics of palm oil itself. |
| PGx | Samanta_2019 | not_relevant | 0 | 0 | The paper reviews the clinical efficacy and safety of cannabidiol for epilepsy and does not report pharmacogenomic effects on the PK/PD of palm oil. |
| popPK | Sanna_2021 | irrelevant | 0 | 0 | The paper investigates the antiviral activity of Hornstedtia bella essential oil against vaccinia virus in vitro and does not involve palm oil or pharmacokinetic parameters. |
| popPK | Santos_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic (motility and toxicity) effects of menthofuran, not the pharmacokinetics (disposition parameters) of palm oil. |
| popPK | Saptarini_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and characterization of a moringa seed oil hair tonic for alopecia, reporting only in silico ADME predictions and stability data, with no experimental pharmacokinetic parameters for the subject drug. |
| popPK | Saxena_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benzyl chloride, not palm oil. |
| popPK | Scheurlen_1993 | irrelevant | 0 | 0 | The paper studies the effects of fish oil (EPA/DHA) on platelet aggregation, not the pharmacokinetics of palm oil. |
| popPK | Scott_1995 | irrelevant | 0 | 0 | The paper describes an MRI imaging technique for conductivity contrast and contains no pharmacokinetic data for palm oil. |
| popPK | Serrano-Rodríguez_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabigerol (CBG) in horses, not palm oil. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | The study investigates the in vitro gallstone dissolving efficacy of a combination containing sesame oil and other ingredients, not the pharmacokinetics of palm oil. |
| popPK | Shahsavari_2008 | irrelevant | 0 | 0 | The paper studies the antioxidant activity and chemical composition of essential oil from Bunium persicum, not the pharmacokinetics of palm oil. |
| popPK | Shang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of Crataegi Fructus carbon dots (a different drug/nanomaterial) on hyperlipidemia, not the pharmacokinetics of palm oil. |
| popPK | Shareef_2014 | irrelevant | 0 | 0 | The paper investigates the pharmacological activity of a plant extract (Operculina turpethum) and does not report pharmacokinetic parameters for the drug palm_oil. |
| PGx | Shen_2017 | not_relevant | 0 | 0 | The paper describes genetic recombination rates in cotton and is unrelated to human pharmacogenomics or palm oil. |
| popPK | Sherry_1984 | irrelevant | 0 | 0 | no_text gate: only 74 chars of text extracted (&lt; 400) |
| popPK | Shin_2011 | irrelevant | 0 | 0 | The paper describes a delivery device for insulin and contains no pharmacokinetic data for palm oil. |
| popPK | Shinto_2024 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of omega-3 PUFAs on brain lesions, not a pharmacokinetic study of palm oil. |
| popPK | Sikorski_2023 | irrelevant | 0 | 0 | The paper is a nutritional epidemiology review analyzing dietary consumption trends and contains no pharmacokinetic data or models for palm oil. |
| popPK | Sikorski_2026 | irrelevant | 0 | 0 | The paper is a toxicology study assessing the phytotoxicity of diesel oil (not palm oil) on algae and aquatic plants, reporting no pharmacokinetic parameters. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | The paper studies the antifungal efficacy of Aloysia essential oils against phytopathogenic fungi, not the pharmacokinetics of palm oil. |
| popPK | Sinclair_2025 | irrelevant | 0 | 0 | The paper describes a clinical trial protocol for peppermint oil and contains no pharmacokinetic data or parameters for palm oil. |
| popPK | Sivakumar_2021 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| PGx | Song_2023 | not_relevant | 0 | 0 | The paper studies fish physiology and cholesterol metabolism, not the pharmacokinetics or pharmacodynamics of palm oil in humans. |
| popPK | Sornard_2026 | irrelevant | 0 | 0 | The study is a nutritional trial measuring serum fatty acid profiles in dogs, not a pharmacokinetic study of palm oil. |
| popPK | Sousa_2023 | irrelevant | 0 | 0 | The paper focuses on the bioactive properties of oilseed cake extracts, not the pharmacokinetics of the drug palm_oil. |
| popPK | Souza_2016 | irrelevant | 0 | 0 | The paper studies the chemical composition and biological activities of Pereskia aculeata leaves, not the pharmacokinetics of palm oil. |
| popPK | Spréa_2024 | irrelevant | 0 | 0 | The paper evaluates essential oils from Mediterranean plants, not palm oil, and contains no pharmacokinetic data. |
| popPK | Staats_1991 | irrelevant | 0 | 0 | The study models the pharmacokinetics of chlorinated hydrocarbons (e.g., trichloroethylene, chloroform) and does not investigate palm oil as a subject drug. |
| popPK | Steinsvåg_2006 | irrelevant | 0 | 0 | The paper describes occupational exposure to oil mist and vapour in offshore drilling facilities, not the pharmacokinetics of palm oil as a drug or substance in biological subjects. |
| popPK | Stephan_1995 | irrelevant | 0 | 0 | The study investigates endothelial function and vascular reactivity in rats treated with cyclosporine A, with no mention of palm oil pharmacokinetics. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for THC (cannabis), not palm oil. |
| popPK | Su_2023 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Swigert_2015 | irrelevant | 0 | 0 | The paper is an aquatic toxicity and chemical composition study of naphthenic acids, not a pharmacokinetic study of palm oil. |
| popPK | Sánchez_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), not palm oil; palm oil is mentioned only as the "sesame oil" vehicle/co-formulation context (likely a misinterpretation of "oil formulation" which refers to the vehicle, but CBD is the drug of interest). |
| popPK | Séguin_2022 | irrelevant | 0 | 0 | The paper investigates polycyclic aromatic compounds (PACs) and metals in mussels, not the pharmacokinetics of the drug palm_oil. |
| popPK | Takano_1990 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, quercetin, etc.) in breast cancer and does not report any pharmacokinetic parameters for palm oil. |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper is a neuroscience study on Kiss1 neurons and thermogenesis in mice, containing no pharmacokinetic data for palm oil. |
| popPK | Tamvapee_2022 | irrelevant | 0 | 0 | The study focuses on the in-vitro cytotoxicity and apoptosis mechanisms of rice bran oil fatty acids in LoVo cells, containing no pharmacokinetic parameters for palm oil. |
| popPK | Tan_2014 | irrelevant | 0 | 0 | The study investigates retinol pharmacokinetics in rats, not palm oil, although oil was used as a vehicle. |
| popPK | Tan_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vitamin A (retinol) in neonatal rats, not the drug palm_oil. |
| PGx | Tang_2026 | not_relevant | 0 | 0 | The paper focuses on plant genetic engineering for soybean yield and nitrogen fixation, not human pharmacogenomics or palm oil PK/PD parameters. |
| popPK | Tanner_1982 | irrelevant | 0 | 0 | The paper is a review/methodological paper on inhalation anesthetic models and does not report quantitative PK parameters for palm oil. |
| PGx | Tao_2024 | not_relevant | 0 | 0 | The paper describes the genetic regulation of oil accumulation in a plant (B. napus), not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Tavares_2015 | irrelevant | 0 | 0 | The paper investigates the phytochemical and antioxidant properties of lemongrass waste and does not involve palm_oil or any pharmacokinetic modeling. |
| popPK | Teixeira_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meloxicam, not palm oil. |
| popPK | Teles_2021 | irrelevant | 0 | 0 | The paper focuses on the chemical characterization and antimicrobial/antioxidant activity of Syzygium aromaticum essential oil and eugenol, with no mention of palm oil or pharmacokinetic parameters. |
| popPK | Tiselius_2017 | irrelevant | 0 | 0 | The study focuses on the ecological toxicity of bilge water (oily mixtures) in copepods and Microtox, not the pharmacokinetics of the drug palm_oil. |
| popPK | Tjalvin_2015 | irrelevant | 0 | 0 | The study reports subjective health complaints following an industrial explosion and contains no pharmacokinetic data or parameters for palm oil. |
| popPK | Tollefsen_2012 | irrelevant | 0 | 0 | The paper studies the toxicity of naphthenic acids in fish hepatocytes and does not report pharmacokinetic parameters for palm oil. |
| popPK | Tomasek_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of OM-89 on bacterial clearance in bladder epithelium and does not report pharmacokinetic parameters (CL, V, ka) for palm oil. |
| popPK | Toyota_2017 | irrelevant | 0 | 0 | The study investigates the toxicology of a chemical dispersant (Corexit 9500) on *Daphnia magna*, not the pharmacokinetics of palm oil. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | The study is a clinical trial on almond protein supplementation and does not report pharmacokinetic parameters for palm oil. |
| popPK | Tsybulskiĭ_2010 | irrelevant | 0 | 0 | The paper describes biosensors using luminescent bacteria for environmental toxicity assessment and contains no pharmacokinetic data for palm oil. |
| popPK | Turcotte_2011 | irrelevant | 0 | 0 | The paper studies the toxicity of alkyl-phenanthrenes in medaka fish and contains no pharmacokinetic parameters for palm oil. |
| popPK | Turner_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate, not palm oil. |
| popPK | Uddin_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacological activity of Clerodendrum infortunatum extracts and does not study the pharmacokinetics of palm_oil. |
| popPK | Ulep_2019 | irrelevant | 0 | 0 | The paper describes a diagnostic assay for bacterial infection using nucleic acid amplification and does not contain any pharmacokinetic data for palm oil. |
| popPK | Ullah_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study of the plant Fingerhuthia africana, not a pharmacokinetic study of the drug palm_oil. |
| popPK | Urasaki_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of CBD oils on cell signaling pathways in an in vitro system and does not involve the drug palm oil or report pharmacokinetic parameters. |
| popPK | Varas_2026 | irrelevant | 0 | 0 | The paper is a formulation stability and dermatological safety study of essential oils for canine pyoderma and contains no pharmacokinetic data for palm oil. |
| popPK | Wan_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Mahuang Decoction components (ephedrine, etc.) in rats, not palm oil. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The paper describes the physical chemistry of liquid crystal droplets and is unrelated to the pharmacokinetics of palm oil. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial properties of Janus nanofibers containing lavender oil, and does not study the pharmacokinetics of palm oil. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity and chemical composition of Litsea cubeba essential oil, not the pharmacokinetics of palm oil. |
| popPK | Watts_2006 | irrelevant | 0 | 0 | The paper is a review of lipoprotein kinetics involving fish oil and phytosterols, and does not contain PK data for palm oil. |
| PGx | Wiederkehr_2025 | not_relevant | 0 | 0 | The paper describes a microfluidic device for multiplex PCR and does not report any pharmacokinetic or pharmacodynamic effects of palm oil or its components. |
| popPK | Winkler_2025 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the psychological efficacy of CBD oil, not a pharmacokinetic study, and contains no PK parameters (CL, V, etc.) for palm oil. |
| popPK | Won_2006 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics (MAC) of ethanol in rats using olive oil (not palm oil) for solubility measurements, and does not report pharmacokinetic parameters for palm oil. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The paper describes an electrochemical separation process for medium-chain carboxylic acids (MCCAs) and does not report pharmacokinetic parameters for palm oil. |
| popPK | Yaima-Yate_2026 | irrelevant | 0 | 0 | The paper is a systematic review of antileishmanial activity of plant extracts (Azadirachta indica, Cnidoscolus spp.) and does not study the pharmacokinetics of palm oil. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a systematic review of PBPK modeling in China and does not report quantitative PK parameters for the specific drug palm_oil. |
| popPK | Ye_2014 | irrelevant | 0 | 0 | The paper describes a soil remediation study using maize oil (not palm oil) and is not a pharmacokinetic study. |
| PGx | Yeo_2025 | not_relevant | 0 | 0 | The paper discusses a genetic metabolic disorder (citrin deficiency), not a pharmacogenomic effect of palm oil on a pharmacokinetic or pharmacodynamic parameter. |
| PGx | York_1984 | not_relevant | 0 | 0 | The paper concerns the effect of the Ah genotype on toxicity from 3-methylcholanthrene, not the pharmacokinetics or pharmacodynamics of palm oil. |
| popPK | Yoshida_2017 | irrelevant | 0 | 0 | The paper describes a bacterial compartment in Rhodococcus erythropolis and is unrelated to the pharmacokinetics of palm_oil. |
| PGx | Yoshioka_2018 | not_relevant | 0 | 0 | The study investigates the protective mechanism of kamebakaurin against acetaminophen toxicity in mice, not the pharmacogenomics of palm oil. |
| popPK | You_2005 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug germacrone (from zedoary turmeric oil), not palm oil. |
| popPK | You_2008 | irrelevant | 0 | 0 | The paper is an environmental health study of volatile organic compounds in air and does not report pharmacokinetic parameters for palm oil. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The study investigates the effects of acute stress on olfactory habituation in humans and contains no pharmacokinetic data or disposition parameters for palm oil. |
| popPK | Yuan_2010 | irrelevant | 0 | 0 | The study investigates the transdermal delivery of lidocaine, not palm_oil. |
| PGx | Yuba_1995 | not_relevant | 0 | 0 | The paper analyzes genetic control of essential oil biosynthesis in plants, which is unrelated to human pharmacogenomics or palm oil pharmacokinetics/dynamics. |
| popPK | Załuski_2015 | irrelevant | 0 | 0 | The paper focuses on phytochemical analysis and in vitro bioactivity of Eleutherococcus fruits, not the pharmacokinetics of palm oil. |
| popPK | Zhakipbekov_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and pharmacological activities of the plant *Cirsium arvense* and does not contain any pharmacokinetic data for palm oil. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The study investigates hydroxycamptothecin (HCPT) nanoparticles, not palm oil, which is a completely different substance. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of Asarum sieboldii essential oil on allergic rhinitis in rats and does not report pharmacokinetic parameters for palm oil. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper analyzes fatal adverse events of rivaroxaban and aspirin, contains no pharmacogenomic data, and does not mention palm oil. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is about fungal disease in soybean and fungicide sensitivity, not pharmacokinetics of palm oil. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper describes the antifungal activity of alpha-pinene, which is not palm oil and does not report pharmacokinetic parameters. |
| popPK | Zheng_2019 | irrelevant | 0 | 0 | The paper studies the antifungal activity of plant essential oils on a fungus, not the pharmacokinetics of palm oil. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | The paper describes the isolation and bioactivity of sesquiterpenoids from Pogostemon cablin, not the pharmacokinetics of palm oil. |
| popPK | Zhou_2019 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| PGx | Zhou_2024 | not_relevant | 0 | 0 | The paper investigates MAGL genes in cotton for lipid metabolism and oil content, not pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of palm oil or any other drug. |
| popPK | Zhu_2017 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of new sesquiterpenoids from Pogostemon cablin (patchouli), not the pharmacokinetics of palm oil. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper concerns fungicide resistance in fungi and does not study palm oil pharmacokinetics. |
| popPK | da_2016 | irrelevant | 0 | 0 | The paper investigates the antidiarrheal activity of a plant extract in mice and does not report any pharmacokinetic parameters for palm oil. |
| popPK | de_2016 | irrelevant | 0 | 0 | The paper is a simulation study on bioreactor hydrodynamics and microbial sulfate reduction, not a pharmacokinetic study of the drug palm_oil. |
| PGx | de_2021 | not_relevant | 0 | 0 | The paper discusses plant biosynthesis and proteomics in Jatropha curcas, which is unrelated to human pharmacogenomics of palm oil. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper focuses on the valorization of beetroot waste for food packaging materials and contains no pharmacokinetic data for palm oil. |
| popPK | Øverjordet_2018 | irrelevant | 0 | 0 | The study assesses the toxicokinetics of crude oil components in copepods, not the pharmacokinetics of palm oil in a subject drug context. |
| popPK | Šunić_2024 | irrelevant | 0 | 0 | The paper analyzes the essential oil content and antioxidant activity of the plant *Crithmum maritimum* (sea fennel), not the pharmacokinetics of the drug palm oil. |
| PGx | Țicolea_2025 | not_relevant | 0 | 0 | The paper is a pharmacological study of an herbal extract, not a pharmacogenomic study involving gene variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpalm_oil%5D&amp;body=Drug%3A%20palm_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_palm_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 14:20 UTC</sub>
