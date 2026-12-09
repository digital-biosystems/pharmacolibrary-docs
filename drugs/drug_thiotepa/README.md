<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01A&quot;,&quot;href&quot;:&quot;atc/L01A.md&quot;},{&quot;label&quot;:&quot;thiotepa&quot;}]"></div>

# thiotepa

- **generic name:** thiotepa
- **ATC codes:** `L01AC01`
- **DrugBank:** [DB04572](https://go.drugbank.com/drugs/DB04572) · **PubChem:** [CID 5453](https://pubchem.ncbi.nlm.nih.gov/compound/5453)
- **molar mass:** 189.218 g/mol (C6H12N3PS) — DrugBank
- **groups:** approved, investigational

## About

Thiotepa is an alkylating antineoplastic agent used to treat cancers like lymphoma and bladder cancer. It is given by intravenous injection, or intracavitary and intravesical routes. Thiotepa is authorised in the European Union for use in hematopoietic stem cell transplantation and neoplasms.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q416507](https://www.wikidata.org/wiki/Q416507), [Wikipedia](https://en.wikipedia.org/wiki/Thiotepa?oldid=1375706057) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| thiotepa | parent | 189.218 | C6H12N3PS | DrugBank | [5453](https://pubchem.ncbi.nlm.nih.gov/compound/5453) | Brooks_2026, Przepiorka_1995, de_2004 |
| 4-hydroxycyclophosphamide | metabolite | — (mass units only) | — | — | — | — |
| TEPA | metabolite | 173.156 | C6H12N3OP | PubChem | [11016](https://pubchem.ncbi.nlm.nih.gov/compound/11016) | Przepiorka_1995 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_tepa</sub> | [Brooks_2026_nlmixr2lib](drugs/drug_thiotepa/Thiotepa_Brooks2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Brooks (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Przepiorka_1995_reference](drugs/drug_thiotepa/Thiotepa_Przepiorka1995_reference.md) | — | parent + metabolite (no model) | 5 | Przepiorka D et al., Dosing of thioTEPA for myeloablative th…, Cancer chemotherapy and pha… (1995) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [DeJonge_2003_PAGE_reference](drugs/drug_thiotepa/Thiotepa_DeJonge2003_reference.md) | — | general linear (no model) | 0 | Milly E de Jonge et al., Integrated population pharmacokinetic m…, PAGE (2003) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Huitema_2001_reference](drugs/drug_thiotepa/Thiotepa_Huitema2001_reference.md) | — | parent + metabolite (no model) | 0 | Huitema AD et al., Population pharmacokinetics of thioTEPA…, British journal of clinical… (2001) | [10.1046/j.1365-2125.2001.01301.x](https://doi.org/10.1046/j.1365-2125.2001.01301.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [de_2004_reference](drugs/drug_thiotepa/Thiotepa_de2004_reference.md) | — | general linear (no model) | 2 | de Jonge ME et al., Integrated Population Pharmacokinetic M…, Journal of pharmacokinetics… (2004) | [10.1023/b:jopa.0000034405.03895.c2](https://doi.org/10.1023/b:jopa.0000034405.03895.c2) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Nock_2011_PAGE_leukopenia](drugs/drug_thiotepa/pd_Nock_2011_PAGE_leukopenia.md) | leukopenia ← thiotepa · direct linear effect | — | V. Nock et al., Leukopenia following triple high-dose c…, PAGE (2011) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [RamónLópez_2007_PAGE_ANC](drugs/drug_thiotepa/pd_Ram_nL_pez_2007_PAGE_ANC.md) | absolute neutrophil count ← none · disease-progression model | — | Ramón-López A. et al., Semi-mechanistic PKPD model for neutrop…, PAGE (2007) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=thiotepa).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | blood | `BCHE` inhibitor | DrugBank actor |
| metabolism | liver | `BCHE` inhibitor, `CYP2B6` inhibitor, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: DNA (cross-linking/alkylation).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:16 | 0:18 | 2/3/0 | 2/0/0 | 0/0/0 | 7,009/2,780 | einfracz / qwen3.8-27b | 6 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 80 matched, 54 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 5  ·  extracted 0  ·  needs review 2  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `DeJonge_2003_PAGE.pdf` | Milly E de Jonge et al., Integrated population pharmacokinetic m…, PAGE (2003) | popPK | 10 |  |  | The paper reports a population PK model for thiotepa in humans with specific numeric values for clearance (inducible and non-inducible), volume of distribution, and elimination rate constants provided in the results text. |
| `Ekhart_2009.pdf` | Ekhart C et al., Polymorphisms of drug-metabolizing enzy…, British journal of clinical… (2009) | pgx | 8 | [10.1111/j.1365-2125.2008.03321.x](https://doi.org/10.1111/j.1365-2125.2008.03321.x) | [19076156](https://www.ncbi.nlm.nih.gov/pubmed/19076156) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Li_2013.pdf` | Li Y et al., The CYP2B6*6 allele significantly alter…, Drug metabolism and disposi… (2013) | pgx | 8 | [10.1124/dmd.113.051631](https://doi.org/10.1124/dmd.113.051631) | [23550066](https://www.ncbi.nlm.nih.gov/pubmed/23550066) | metadata signals extractable PGX data (CYP2B6*6, PK/PD-context) |
| `Rae_2002.pdf` | Rae JM et al., Triethylenethiophosphoramide is a speci…, Drug metabolism and disposi… (2002) | pgx | 7 | [10.1124/dmd.30.5.525](https://doi.org/10.1124/dmd.30.5.525) | [11950782](https://www.ncbi.nlm.nih.gov/pubmed/11950782) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Ramírez_2004.pdf` | Ramírez J et al., CYP2B6, CYP3A4, and CYP2C19 are respons…, Drug metabolism and disposi… (2004) | pgx | 7 |  | [15319333](https://www.ncbi.nlm.nih.gov/pubmed/15319333) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Richter_2005.pdf` | Richter T et al., Inhibition of human CYP2B6 by N,N',N''-…, Biochemical pharmacology (2005) | pgx | 7 | [10.1016/j.bcp.2004.10.008](https://doi.org/10.1016/j.bcp.2004.10.008) | [15652242](https://www.ncbi.nlm.nih.gov/pubmed/15652242) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Seo_2008.pdf` | Seo KA et al., The monoterpenoids citral and geraniol…, Chemico-biological interact… (2008) | pgx | 7 | [10.1016/j.cbi.2008.06.003](https://doi.org/10.1016/j.cbi.2008.06.003) | [18611395](https://www.ncbi.nlm.nih.gov/pubmed/18611395) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Ward_2003.pdf` | Ward BA et al., The cytochrome P450 2B6 (CYP2B6) is the…, The Journal of pharmacology… (2003) | pgx | 7 | [10.1124/jpet.103.049601](https://doi.org/10.1124/jpet.103.049601) | [12676886](https://www.ncbi.nlm.nih.gov/pubmed/12676886) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Ekhart_2008.pdf` | Ekhart C et al., Relations between polymorphisms in drug…, Pharmacogenetics and genomi… (2008) | pgx | 5 | [10.1097/FPC.0b013e328313aaa4](https://doi.org/10.1097/FPC.0b013e328313aaa4) | [18854779](https://www.ncbi.nlm.nih.gov/pubmed/18854779) | metadata signals extractable PGX data (CYP2B6) |
| `Zhou_2018.pdf` | Zhou X et al., CYP1A1 genetic polymorphism is a promis…, Cancer chemotherapy and pha… (2018) | pgx | 5 | [10.1007/s00280-017-3500-9](https://doi.org/10.1007/s00280-017-3500-9) | [29242966](https://www.ncbi.nlm.nih.gov/pubmed/29242966) | metadata signals extractable PGX data (CYP1A1) |

<sub>queue written 2026-12-08 08:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Aversa_1998 | not_relevant | 0 | 0 | The paper reports clinical outcomes (engraftment, relapse, survival) following a transplant regimen containing thiotepa, but it does not report any pharmacokinetic or pharmacodynamic parameters of thiotepa or any gene-variant-specific effects on these parameters. |
| PGx | Aversa_2002 | not_relevant | 0 | 0 | The paper reports clinical outcomes of haploidentical stem cell transplantation and discusses NK cell alloreactivity; it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thiotepa. |
| PGx | Bae_2013 | not_relevant | 0 | 0 | The study evaluates sibutramine as a CYP2B6 inhibitor and does not report pharmacogenomic effects on thiotepa PK/PD. |
| PGx | Ben_2021 | not_relevant | 3 | 5 | The paper is a review focused on busulfan, treosulfan, and clofarabine; while it mentions thiotepa as a conditioning agent, it does not report pharmacogenomic data or PK/PD parameters specific to thiotepa. |
| popPK | Ben_2026 | irrelevant | 0 | 0 | The study focuses on busulfan pharmacokinetics and outcomes; thiotepa is only listed as a co-administered conditioning agent. |
| popPK | Chen_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclophosphamide, with thiotepa only mentioned as a co-administered agent for which no parameters are reported. |
| PGx | Contreras_2020 | not_relevant | 0 | 0 | The paper reports clinical outcomes (engraftment, survival, GVHD) for a conditioning regimen but does not report any pharmacogenomic analysis or specific PK/PD parameter changes for thiotepa linked to gene variants. |
| popPK | DeJonge_2005_PAGE | irrelevant | 2 | 0 | The study is a clinical dosing trial that uses pre-existing population PK models (cited as [3]) rather than reporting new quantitative PK parameter values (CL, V, etc.) for thiotepa in the provided text. |
| PGx | Ekhart_2008 | not_relevant | 1 | 0 | The study reports associations between ALDH1A1 and ALDH3A1 genotypes and clinical toxicity endpoints (liver toxicity, haemorrhagic cystitis), not the pharmacokinetic (e.g., AUC) or pharmacodynamic (e.g., enzyme activity) parameters of thiotepa itself. |
| PGx | Ekhart_2008_2 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of cyclophosphamide and 4-hydroxycyclophosphamide, not thiotepa. |
| popPK | Ekhart_2009 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| PGx | Ganesan_2009 | not_relevant | 0 | 0 | The paper studies primaquine toxicity and mentions thiotepa only as a CYP2B6 inhibitor, not as the drug of interest for PK/PD pharmacogenomics. |
| PGx | Gor_2010 | not_relevant | 0 | 0 | The paper reports associations between gene variants and survival outcomes (DFS/OS) for a chemotherapy regimen containing thiotepa, but it does not measure or report changes in specific pharmacokinetic (PK) or pharmacodynamic (PD) parameters of thiotepa itself. |
| popPK | Huitema_2001_2 | irrelevant | 0 | 0 | The study models the pharmacokinetics of cyclophosphamide and its metabolites, with thiotepa acting only as an inhibitor in the drug-drug interaction, and reports no quantitative PK parameters for thiotepa itself. |
| popPK | Huitema_2002 | relevant | 10 | 0 | The paper is a population pharmacokinetic study of thiotepa in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text excerpt. |
| PGx | Jacobson_2002 | not_relevant | 1 | 0 | The paper identifies the enzymes (CYP3A4, CYP2B6) involved in thiotepa metabolism in vitro but does not report data on gene variants or their effect on PK/PD parameters. |
| PGx | Li_2013 | not_relevant | 0 | 0 | The study focuses on the pharmacogenomics of ketamine metabolism, not thiotepa. |
| PGx | Miyazawa_2006 | not_relevant | 0 | 0 | The paper studies the metabolism of fenchone, not thiotepa; thiotepa is only mentioned as an inhibitor in the context of CYP2A6/2B6 activity. |
| PGx | Miyazawa_2007 | not_relevant | 0 | 0 | The paper investigates the metabolism of (-)-fenchone, not thiotepa, and thiotepa is only mentioned as an inhibitor. |
| PGx | Nakahashi_2015 | not_relevant | 0 | 0 | The paper investigates the metabolism of rose oxide by CYP enzymes, not the pharmacokinetics or pharmacodynamics of thiotepa. |
| popPK | Nock_2010_PAGE | irrelevant | 2 | 0 | The paper is a PK/PD study focused on leukopenia, and while thiotepa is a drug in the regimen, no specific quantitative PK parameter values (CL, V, etc.) for thiotepa are reported in the text, only that they were "in line with previous knowledge." |
| popPK | Nock_2011_PAGE | relevant | 5 | 0 | The study reports a population PK model for thiotepa, but specific numeric parameter estimates (CL, V, etc.) are not provided in the text, only a qualitative statement that they align with previous publications. |
| PGx | Ocanto_2020 | not_relevant | 0 | 0 | The paper describes the clinical feasibility and outcomes of a TLI-based conditioning regimen for haploidentical transplantation and does not report any pharmacogenomic associations or effects on thiotepa pharmacokinetics or pharmacodynamics. |
| PGx | Pai_2024 | not_relevant | 4 | 2 | The study focuses on treosulfan pharmacogenomics (GSTA1/NQO1 effects on treosulfan/metabolite AUC), not thiotepa. |
| PGx | Rae_2002 | not_relevant | 0 | 0 | The paper identifies thiotepa as an inhibitor of CYP2B6, affecting cyclophosphamide metabolism, but does not report pharmacogenomic effects of genetic variants on thiotepa's own PK or PD. |
| PGx | Ramírez_2004 | not_relevant | 0 | 0 | The paper investigates the metabolism of meperidine, not thiotepa. |
| PGx | Richter_2005 | not_relevant | 0 | 0 | The paper reports mechanism-based inhibition of CYP2B6 by thiotepa, not a pharmacogenomic effect where a patient's gene variant changes thiotepa's PK/PD. |
| PGx | Seo_2008 | not_relevant | 1 | 0 | The paper discusses citral and geraniol as CYP2B6 inhibitors, not the pharmacogenomics of thiotepa (thio-TEPA is only mentioned as a comparative inhibitor). |
| PGx | Song_2015 | not_relevant | 2 | 3 | The paper reports associations between CYP2B6 genotypes and survival outcomes (PFS/OS), which are clinical endpoints, rather than direct pharmacokinetic (PK) or pharmacodynamic (PD) parameters of thiotepa (such as AUC, Cmax, or drug effect on a specific biological marker). |
| PGx | Vogel_1989 | not_relevant | 1 | 0 | The study uses thiotepa as a test chemical to characterize Drosophila excision repair deficiency and mutagenicity, not to determine if a human genotype alters thiotepa's pharmacokinetics or pharmacodynamics. |
| PGx | Walsky_2007 | not_relevant | 0 | 0 | The paper investigates thiotepa's selectivity as a CYP2B6 inhibitor, not the impact of genetic variants on thiotepa's pharmacokinetics or pharmacodynamics. |
| popPK | Ward_2003 | irrelevant | 0 | 0 | no_text gate: only 209 chars of text extracted (&lt; 400) |
| PD | Ward_2003 | not_relevant | 0 | 0 | The paper focuses on efavirenz metabolism and CYP2B6 activity, not thiotepa pharmacodynamics. |
| PGx | Ward_2003 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenomics of efavirenz and CYP2B6, containing no information regarding thiotepa. |
| popPK | Weigt_2011 | irrelevant | 0 | 0 | The study is a teratogenicity assay in zebrafish embryos and does not report pharmacokinetic disposition parameters (CL, V, T1/2) for thiotepa. |
| PGx | Wright_2015 | not_relevant | 3 | 1 | The paper is a general analysis/review identifying gaps in pharmacogenomic data for transplant conditioning agents, including thiotepa, but does not report specific quantitative effects of gene variants on thiotepa PK/PD parameters. |
| PGx | Zhou_2015 | not_relevant | 3 | 4 | The study reports an association between GSTP1 genotype and clinical outcomes (PFS), not a direct measurement of thiotepa's pharmacokinetic or pharmacodynamic parameters. |
| PGx | Zhou_2018 | not_relevant | 5 | 5 | The study reports associations between CYP1A1 genotype and clinical outcomes (PFS, OS), but does not measure or report specific pharmacokinetic (PK) or pharmacodynamic (PD) parameters (e.g., Cmax, AUC, biomarkers) of thiotepa. |
| popPK | de_2005 | irrelevant | 4 | 2 | The study performs a population PK analysis but reports only relative changes (percentages) in clearance and exposure rather than absolute quantitative parameter values (CL, V, etc.). |
| popPK | de_2005_2 | irrelevant | 2 | 0 | The study models the pharmacokinetics of cyclophosphamide and its metabolites, treating thiotepa only as a co-administered drug that inhibits cyclophosphamide activation, without reporting quantitative disposition parameters for thiotepa itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthiotepa%5D&amp;body=Drug%3A%20thiotepa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thiotepa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 08:16 UTC</sub>
