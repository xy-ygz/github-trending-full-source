package com.githubtrendings.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RepositorySummaryDTO {
    private String repositoryName;
    private String owner;
    private String url;
    private String summary;
    private String highlights;
    private String useCases;
}
