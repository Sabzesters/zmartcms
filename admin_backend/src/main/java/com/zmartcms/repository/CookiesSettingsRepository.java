package com.zmartcms.repository;

import com.zmartcms.entity.CookiesSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CookiesSettingsRepository extends JpaRepository<CookiesSettings, Long> {
}
